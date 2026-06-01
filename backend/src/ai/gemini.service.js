const env = require('../config/env');
const { generateWithGemini } = require('./providers/gemini.provider');

const DEFAULT_RETRY_COUNT = 3;
const DEFAULT_RETRY_DELAY_MS = 250;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sanitizeText(value = '') {
  return String(value)
    .replace(/```json/gi, '```')
    .replace(/```/g, '')
    .replace(/\u0000/g, '')
    .trim();
}

function extractJsonSegment(rawValue = '') {
  const text = sanitizeText(rawValue);
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');

  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    return '';
  }

  return text.slice(firstBrace, lastBrace + 1);
}

function sanitizeStructuredObject(value, fallback) {
  const target = value && typeof value === 'object' ? value : fallback;
  if (!target || typeof target !== 'object') {
    return fallback;
  }

  const sanitized = Array.isArray(target) ? [] : {};

  for (const [key, item] of Object.entries(target)) {
    if (item === null || item === undefined) {
      continue;
    }

    if (typeof item === 'string') {
      sanitized[key] = sanitizeText(item);
      continue;
    }

    if (Array.isArray(item)) {
      sanitized[key] = item
        .filter((entry) => entry !== null && entry !== undefined)
        .map((entry) => (typeof entry === 'string' ? sanitizeText(entry) : entry));
      continue;
    }

    if (typeof item === 'object') {
      sanitized[key] = sanitizeStructuredObject(item, {});
      continue;
    }

    sanitized[key] = item;
  }

  return sanitized;
}

function safeParseJson(rawValue, fallback) {
  if (!rawValue) {
    return fallback;
  }

  if (typeof rawValue === 'object') {
    return sanitizeStructuredObject(rawValue, fallback);
  }

  const cleaned = extractJsonSegment(rawValue);

  if (!cleaned) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(cleaned);
    return sanitizeStructuredObject(parsed, fallback);
  } catch (error) {
    return fallback;
  }
}

async function executeWithRetries(operation, { retries = DEFAULT_RETRY_COUNT, delayMs = DEFAULT_RETRY_DELAY_MS } = {}) {
  let lastError = null;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await operation(attempt);
    } catch (error) {
      lastError = error;

      if (attempt < retries) {
        await sleep(delayMs * (attempt + 1));
      }
    }
  }

  throw lastError;
}

function buildQuestionPrompt({ roleTitle, resumeAnalysis, jdAnalysis, difficulty, skillFocus }) {
  return `You are a mock interview question generator.
Return STRICT JSON only and nothing else.

Schema:
{
  "questionText": "string",
  "voiceScript": "string",
  "expectedSignals": ["string"],
  "category": "string",
  "skillTags": ["string"],
  "explanation": "string"
}

Role: ${roleTitle || 'General Software Engineer'}
Difficulty: ${difficulty || 'Easy'}
Skill focus: ${skillFocus || 'general'}
Resume analysis: ${JSON.stringify(resumeAnalysis || {})}
JD analysis: ${JSON.stringify(jdAnalysis || {})}`;
}

function buildEvaluationPrompt({ questionText, answerText, expectedSignals }) {
  return `You are a semantic evaluator for a mock interview.
Return STRICT JSON only and nothing else.

Schema:
{
  "accuracy": 0,
  "clarity": 0,
  "depth": 0,
  "relevance": 0,
  "feedback": "string",
  "explanation": "string",
  "strengths": ["string"],
  "weaknesses": ["string"],
  "skillTags": ["string"]
}

Question: ${questionText}
Expected signals: ${JSON.stringify(expectedSignals || [])}
Answer: ${answerText}`;
}

function buildFeedbackPrompt({ questionText, answerText, semanticScores, weightedScore }) {
  return `You are a feedback generator for a mock interview.
Return STRICT JSON only and nothing else.

Schema:
{
  "feedback": "string",
  "actionItems": ["string"],
  "strengths": ["string"],
  "weaknesses": ["string"],
  "explanation": "string"
}

Question: ${questionText}
Answer: ${answerText}
Semantic scores: ${JSON.stringify(semanticScores || {})}
Deterministic weighted score: ${weightedScore}`;
}

function buildSkillExtractionPrompt(resumeText) {
  return `You are a resume analysis service.
Return STRICT JSON only and nothing else.

Schema:
{
  "skills": ["string"],
  "technologies": ["string"],
  "projects": ["string"],
  "experienceLevel": "string",
  "roleRelevance": "string",
  "summary": "string"
}

Resume: ${resumeText}`;
}

function buildJobPrompt(jobDescription) {
  return `You are a job description analysis service.
Return STRICT JSON only and nothing else.

Schema:
{
  "roleTitle": "string",
  "requiredSkills": ["string"],
  "niceToHaveSkills": ["string"],
  "interviewFlow": ["string"],
  "roleRelevance": "string",
  "summary": "string"
}

Job description: ${jobDescription}`;
}

function getFallbacks() {
  return {
    question_generation: {
      questionText: 'Tell me about a technical challenge you solved recently.',
      voiceScript: 'Tell me about a technical challenge you solved recently.',
      expectedSignals: ['clarity', 'depth', 'relevance'],
      category: 'general',
      skillTags: ['general'],
      explanation: 'Fallback question used because Gemini returned invalid structured JSON.'
    },
    answer_evaluation: {
      accuracy: 5,
      clarity: 5,
      depth: 5,
      relevance: 5,
      feedback: 'Fallback semantic assessment used because Gemini returned invalid structured JSON.',
      explanation: 'Gemini output could not be parsed into valid JSON.',
      strengths: [],
      weaknesses: [],
      skillTags: []
    },
    feedback_generation: {
      feedback: 'Good answer with room to add more depth.',
      actionItems: ['Add one concrete example.', 'Explain the trade-offs you considered.'],
      strengths: [],
      weaknesses: [],
      explanation: 'Fallback feedback used because Gemini returned invalid structured JSON.'
    },
    resume_analysis: {
      skills: [],
      technologies: [],
      projects: [],
      experienceLevel: 'beginner',
      roleRelevance: 'unknown',
      summary: 'Fallback analysis used because Gemini returned invalid structured JSON.'
    },
    job_analysis: {
      roleTitle: 'General Software Engineer',
      requiredSkills: [],
      niceToHaveSkills: [],
      interviewFlow: [],
      roleRelevance: 'unknown',
      summary: 'Fallback analysis used because Gemini returned invalid structured JSON.'
    }
  };
}

async function invokeGemini(prompt) {
  const key = env.GEMINI_API_KEY;

  if (!key) {
    return generateWithGemini(prompt);
  }

  try {
    const { GoogleGenerativeAI } = require('@google/generative-ai');
    const client = new GoogleGenerativeAI(key);
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const response = await model.generateContent(prompt);
    const text = response?.response?.text?.() || response?.response?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('') || '';

    return {
      provider: 'gemini',
      output: text,
      json: null
    };
  } catch (error) {
    return generateWithGemini(prompt);
  }
}

async function requestStructuredJson(operation, promptBuilder, input, options = {}) {
  const fallback = getFallbacks()[operation];

  const result = await executeWithRetries(async () => {
    const prompt = promptBuilder(input);
    const response = await invokeGemini(prompt);
    const parsed = safeParseJson(response?.json ?? response?.output, fallback);

    return {
      ...parsed,
      _meta: {
        operation,
        provider: response?.provider || 'gemini',
        sanitized: true,
        parsedFrom: typeof response?.output === 'string' ? 'output' : 'json'
      }
    };
  }, options);

  return result;
}

async function generateQuestionPayload(input) {
  return requestStructuredJson('question_generation', buildQuestionPrompt, input);
}

async function evaluateAnswerSemantics(input) {
  return requestStructuredJson('answer_evaluation', buildEvaluationPrompt, input);
}

async function generateFeedback(input) {
  return requestStructuredJson('feedback_generation', buildFeedbackPrompt, input);
}

async function extractResumeSkills(resumeText) {
  return requestStructuredJson('resume_analysis', buildSkillExtractionPrompt, resumeText);
}

async function analyzeJobDescription(jobDescription) {
  return requestStructuredJson('job_analysis', buildJobPrompt, jobDescription);
}

module.exports = {
  sanitizeText,
  extractJsonSegment,
  safeParseJson,
  executeWithRetries,
  requestStructuredJson,
  generateQuestionPayload,
  evaluateAnswerSemantics,
  generateFeedback,
  extractResumeSkills,
  analyzeJobDescription,
  buildQuestionPrompt,
  buildEvaluationPrompt,
  buildFeedbackPrompt,
  buildSkillExtractionPrompt,
  buildJobPrompt
};