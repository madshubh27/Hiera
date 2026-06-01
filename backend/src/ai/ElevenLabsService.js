const crypto = require('crypto');

const DEFAULT_BASE_URL = 'https://api.elevenlabs.io/v1';
const DEFAULT_MODEL_ID = 'eleven_multilingual_v2';
const DEFAULT_VOICE_ID = 'JBFqnCBsd6RMkjVDRZzb';
const DEFAULT_OUTPUT_FORMAT = 'mp3_44100_128';

const audioCache = new Map();

function buildCacheKey(text, options = {}) {
  const payload = {
    text: String(text || '').trim(),
    voiceId: options.voiceId || DEFAULT_VOICE_ID,
    modelId: options.modelId || DEFAULT_MODEL_ID,
    voiceSettings: options.voiceSettings || {},
    outputFormat: options.outputFormat || DEFAULT_OUTPUT_FORMAT
  };

  return crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex');
}

function sanitizeText(text) {
  return String(text || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getElevenLabsConfig(overrides = {}) {
  const apiKey = overrides.apiKey || process.env.ELEVENLABS_API_KEY || '';
  if (!apiKey) {
    throw new Error('ELEVENLABS_API_KEY is required to generate voice audio.');
  }

  return {
    apiKey,
    baseUrl: overrides.baseUrl || process.env.ELEVENLABS_BASE_URL || DEFAULT_BASE_URL,
    voiceId: overrides.voiceId || process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID,
    modelId: overrides.modelId || process.env.ELEVENLABS_MODEL_ID || DEFAULT_MODEL_ID,
    outputFormat: overrides.outputFormat || process.env.ELEVENLABS_OUTPUT_FORMAT || DEFAULT_OUTPUT_FORMAT,
    voiceSettings: overrides.voiceSettings || {
      stability: 0.45,
      similarity_boost: 0.85,
      style: 0.2,
      use_speaker_boost: true
    }
  };
}

function buildRequestBody(text, config) {
  return {
    text: sanitizeText(text),
    model_id: config.modelId,
    voice_settings: config.voiceSettings,
    pronunciation_dictionary_locators: []
  };
}

function createApiError(message, statusCode = 500, details = {}) {
  const error = new Error(message);
  error.name = 'ElevenLabsServiceError';
  error.statusCode = statusCode;
  error.details = details;
  return error;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 30000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    return response;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw createApiError('ElevenLabs request timed out.', 504, { url });
    }

    throw createApiError('ElevenLabs request failed.', 502, { url, reason: error.message });
  } finally {
    clearTimeout(timeout);
  }
}

async function generateSpeech(text, options = {}) {
  const config = getElevenLabsConfig(options);
  const cacheKey = buildCacheKey(text, config);

  if (audioCache.has(cacheKey)) {
    return {
      ...audioCache.get(cacheKey),
      cached: true
    };
  }

  const endpoint = `${config.baseUrl}/text-to-speech/${config.voiceId}?output_format=${encodeURIComponent(config.outputFormat)}`;
  const response = await fetchWithTimeout(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'xi-api-key': config.apiKey,
      Accept: 'audio/mpeg'
    },
    body: JSON.stringify(buildRequestBody(text, config))
  }, options.timeoutMs || 30000);

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '');
    throw createApiError('Failed to generate ElevenLabs speech.', response.status, {
      statusText: response.statusText,
      body: errorBody
    });
  }

  const audioBuffer = Buffer.from(await response.arrayBuffer());
  const result = {
    audioBuffer,
    contentType: response.headers.get('content-type') || 'audio/mpeg',
    voiceId: config.voiceId,
    modelId: config.modelId,
    outputFormat: config.outputFormat,
    cached: false,
    generatedAt: new Date().toISOString()
  };

  audioCache.set(cacheKey, result);
  return result;
}

async function generateInterviewerVoice(text, options = {}) {
  return generateSpeech(text, {
    ...options,
    voiceSettings: {
      stability: 0.6,
      similarity_boost: 0.9,
      style: 0.35,
      use_speaker_boost: true,
      ...(options.voiceSettings || {})
    }
  });
}

async function streamSpeech(text, res, options = {}) {
  try {
    const audio = await generateSpeech(text, options);

    res.setHeader('Content-Type', audio.contentType);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('X-Audio-Cached', String(audio.cached));
    return res.send(audio.audioBuffer);
  } catch (error) {
    return handleElevenLabsError(error, res);
  }
}

async function replaySpeech(text, res, options = {}) {
  const audio = await generateSpeech(text, options);

  res.setHeader('Content-Type', audio.contentType);
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.setHeader('X-Audio-Replay', 'true');
  res.setHeader('X-Audio-Cached', String(audio.cached));
  return res.send(audio.audioBuffer);
}

function getCachedAudio(text, options = {}) {
  const config = getElevenLabsConfig(options);
  const cacheKey = buildCacheKey(text, config);
  return audioCache.get(cacheKey) || null;
}

function clearAudioCache() {
  audioCache.clear();
}

function getAudioCacheStats() {
  return {
    entries: audioCache.size,
    keys: Array.from(audioCache.keys())
  };
}

function handleElevenLabsError(error, res) {
  const statusCode = error.statusCode || 500;
  const payload = {
    success: false,
    message: error.message || 'Failed to synthesize interviewer voice.',
    details: error.details || {}
  };

  if (res && typeof res.status === 'function') {
    return res.status(statusCode).json(payload);
  }

  throw createApiError(payload.message, statusCode, payload.details);
}

module.exports = {
  generateSpeech,
  generateInterviewerVoice,
  streamSpeech,
  replaySpeech,
  getCachedAudio,
  clearAudioCache,
  getAudioCacheStats,
  handleElevenLabsError,
  buildCacheKey,
  sanitizeText,
  getElevenLabsConfig,
  createApiError
};