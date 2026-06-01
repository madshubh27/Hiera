import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';

/* ─── Text-to-Speech helper ─── */
function speak(text, { rate = 0.95, pitch = 1, volume = 1, voice = null, onEnd, onStart } = {}) {
  if (!window.speechSynthesis) { onEnd?.(); return () => {}; }
  window.speechSynthesis.cancel(); // cancel any in-progress speech
  const utt = new SpeechSynthesisUtterance(text);
  utt.rate   = rate;
  utt.pitch  = pitch;
  utt.volume = volume;
  utt.lang   = 'en-US';
  if (voice) utt.voice = voice;
  utt.onstart = () => onStart?.();
  utt.onend   = () => onEnd?.();
  utt.onerror = () => onEnd?.();   // fall through to IDLE on error
  window.speechSynthesis.speak(utt);
  return () => window.speechSynthesis.cancel();
}

/* ─── Best available English voice (handles Chrome async loading) ─── */
function getVoices() {
  return new Promise(resolve => {
    const synth = window.speechSynthesis;
    if (!synth) return resolve(null);
    let voices = synth.getVoices();
    if (voices.length > 0) return resolve(pickBestVoice(voices));
    // Chrome fires voiceschanged asynchronously
    const handler = () => {
      voices = synth.getVoices();
      if (voices.length > 0) { synth.removeEventListener('voiceschanged', handler); resolve(pickBestVoice(voices)); }
    };
    synth.addEventListener('voiceschanged', handler);
    // Fallback: if voiceschanged never fires, resolve null after 1.5s
    setTimeout(() => { synth.removeEventListener('voiceschanged', handler); resolve(null); }, 1500);
  });
}

function pickBestVoice(voices) {
  const preferred = ['Google US English', 'Microsoft David Desktop', 'Microsoft Zira Desktop', 'Alex', 'Samantha'];
  for (const name of preferred) {
    const v = voices.find(v => v.name === name);
    if (v) return v;
  }
  return voices.find(v => v.lang?.startsWith('en-US')) || voices.find(v => v.lang?.startsWith('en')) || null;
}

/* ─── constants ─── */
const DIFF = {
  Easy:   { color: '#10b981', bg: 'rgba(16,185,129,0.1)',   ring: 'rgba(16,185,129,0.3)'  },
  Medium: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',   ring: 'rgba(245,158,11,0.3)'  },
  Hard:   { color: '#ef4444', bg: 'rgba(239,68,68,0.1)',    ring: 'rgba(239,68,68,0.3)'   },
};

const STATES = {
  AI_SPEAKING:   'ai_speaking',
  LISTENING:     'listening',
  PROCESSING:    'processing',
  GENERATING:    'generating',
  TIMEOUT_WARN:  'timeout_warn',
  IDLE:          'idle',
};

const STATUS_MESSAGES = {
  [STATES.AI_SPEAKING]:  { text: 'AI interviewer is speaking…',          icon: '🎙️' },
  [STATES.LISTENING]:    { text: 'Listening — speak your answer clearly', icon: '👂' },
  [STATES.PROCESSING]:   { text: 'Processing your answer…',              icon: '⚙️' },
  [STATES.GENERATING]:   { text: 'Generating next question…',            icon: '🧠' },
  [STATES.TIMEOUT_WARN]: { text: 'Time is running out — wrap up!',       icon: '⏳' },
  [STATES.IDLE]:         { text: 'Ready — press the mic to begin',       icon: '💬' },
};

function pad(n) { return String(n).padStart(2, '0'); }
function fmt(s) { return `${pad(Math.floor(Math.max(0,s)/60))}:${pad(Math.max(0,s)%60)}`; }

/* ─── WaveBars (AI speaking animation) ─── */
function WaveBars({ active }) {
  return (
    <div className="flex items-end gap-[3px]" style={{ height: 28 }}>
      {[0.6,1,0.75,1.1,0.5,0.9,0.65].map((h, i) => (
        <motion.div
          key={i}
          style={{ width: 3, borderRadius: 2, background: 'linear-gradient(to top,#6366f1,#38bdf8)' }}
          animate={active ? { height: [6, h * 24, 6] } : { height: 6 }}
          transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.08, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

/* ─── Mic button ─── */
function MicButton({ state, onStart, onStop, disabled }) {
  const isListening = state === STATES.LISTENING || state === STATES.TIMEOUT_WARN;
  const isProcessing = state === STATES.PROCESSING || state === STATES.GENERATING;

  return (
    <div className="relative flex items-center justify-center">
      {isListening && (
        <>
          <motion.div className="absolute rounded-full" style={{ width: 96, height: 96, background: 'rgba(99,102,241,0.15)' }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }} transition={{ duration: 1.6, repeat: Infinity }} />
          <motion.div className="absolute rounded-full" style={{ width: 80, height: 80, background: 'rgba(99,102,241,0.12)' }}
            animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0, 0.4] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0.3 }} />
        </>
      )}
      <motion.button
        id="mic-toggle-btn"
        onClick={isListening ? onStop : onStart}
        disabled={disabled || isProcessing}
        whileHover={{ scale: disabled || isProcessing ? 1 : 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full transition-all disabled:opacity-50"
        style={{
          background: isListening
            ? 'linear-gradient(135deg,#ef4444,#dc2626)'
            : isProcessing
            ? 'rgba(255,255,255,0.08)'
            : 'linear-gradient(135deg,#6366f1,#4f46e5)',
          boxShadow: isListening ? '0 0 30px rgba(239,68,68,0.4)' : '0 0 20px rgba(99,102,241,0.3)',
        }}
      >
        {isProcessing ? (
          <motion.div className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white"
            animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
        ) : isListening ? (
          <svg viewBox="0 0 24 24" fill="white" className="h-6 w-6">
            <rect x="10" y="2" width="4" height="12" rx="2"/>
            <path d="M6 10a6 6 0 0012 0M12 18v4M9 22h6"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="h-6 w-6">
            <rect x="9" y="2" width="6" height="12" rx="3"/>
            <path d="M5 10a7 7 0 0014 0M12 19v3M9 22h6"/>
          </svg>
        )}
      </motion.button>
    </div>
  );
}

/* ─── Timer ring ─── */
function TimerRing({ seconds, total }) {
  const r = 38;
  const circ = 2 * Math.PI * r;
  const pct = Math.max(0, seconds / total);
  const warn = seconds <= 15;
  const critical = seconds <= 8;
  const color = critical ? '#ef4444' : warn ? '#f59e0b' : '#6366f1';

  return (
    <div className="relative flex items-center justify-center" style={{ width: 100, height: 100 }}>
      <svg width="100" height="100" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
        <motion.circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="5"
          strokeLinecap="round" strokeDasharray={circ}
          animate={{ strokeDashoffset: circ * (1 - pct) }}
          transition={{ duration: 0.5, ease: 'linear' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-xl font-bold text-white" style={{ fontFamily: 'monospace' }}>{fmt(seconds)}</span>
        <span className="text-[10px] text-slate-500 uppercase tracking-wider">Timer</span>
      </div>
      {warn && (
        <motion.div className="absolute inset-0 rounded-full"
          animate={{ boxShadow: [`0 0 0px ${color}00`, `0 0 16px ${color}60`, `0 0 0px ${color}00`] }}
          transition={{ duration: 1, repeat: Infinity }} />
      )}
    </div>
  );
}

/* ─── Difficulty badge ─── */
function DiffBadge({ diff }) {
  const meta = DIFF[diff] || DIFF.Medium;
  return (
    <div className="flex items-center gap-2 rounded-lg px-3 py-1.5"
      style={{ background: meta.bg, border: `1px solid ${meta.ring}` }}>
      <div className="h-1.5 w-1.5 rounded-full" style={{ background: meta.color }} />
      <span className="text-xs font-semibold" style={{ color: meta.color }}>{diff}</span>
    </div>
  );
}

/* ─── Progress dots ─── */
function ProgressDots({ current, total }) {
  return (
    <div className="flex flex-col gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div key={i}
          className="h-1.5 rounded-full transition-all duration-500"
          style={{
            width: i < current ? 28 : i === current ? 20 : 12,
            background: i < current ? '#6366f1' : i === current ? '#818cf8' : 'rgba(255,255,255,0.12)',
          }}
          animate={{ opacity: i === current ? [0.7, 1, 0.7] : 1 }}
          transition={{ duration: 1.2, repeat: i === current ? Infinity : 0 }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════ */
/* MAIN COMPONENT                         */
/* ═══════════════════════════════════════ */
export function VoiceInterviewScreen({
  interviewerName = 'Alex',
  candidateName = 'Candidate',
  interviewerPrompt = 'Tell me about a challenging project you have worked on recently.',
  difficulty = 'Medium',
  currentQuestionIndex = 1,
  totalQuestions = 5,
  questionTimerSeconds = 90,
  onTranscriptChange,
  onSubmitAnswer,
  onAdvanceQuestion,
  onEndInterview,   // <-- dedicated end handler
}) {
  const [uiState, setUiState] = useState(STATES.AI_SPEAKING);
  const [secondsLeft, setSecondsLeft] = useState(questionTimerSeconds);
  const [submitted, setSubmitted] = useState(false);
  const [prevDifficulty, setPrevDifficulty] = useState(null);
  const [diffTransitionMsg, setDiffTransitionMsg] = useState('');
  const [typedAnswer, setTypedAnswer] = useState('');
  const [inputMode, setInputMode] = useState('voice'); // 'voice' or 'text'
  const inputModeRef = useRef('voice');
  const timerRef = useRef(null);
  const cancelTtsRef = useRef(null); // holds the cancel fn for current TTS

  const { transcript, listening, startListening, stopListening, error, microphoneAllowed } =
    useSpeechRecognition({
      continuous: true,
      interimResults: true,
      language: 'en-US',
      silenceTimeoutMs: 2000,
      clearTranscriptOnStart: true,
    });

  const progress = useMemo(
    () => Math.round(((currentQuestionIndex - 1) / totalQuestions) * 100),
    [currentQuestionIndex, totalQuestions]
  );

  const handleStopRef = useRef(null);

  // Sync ref to latest inputMode to avoid stale closures in TTS onEnd callback
  useEffect(() => {
    inputModeRef.current = inputMode;
  }, [inputMode]);

  // Sync typedAnswer with SpeechRecognition transcript when in voice mode
  useEffect(() => {
    if (inputMode === 'voice') {
      setTypedAnswer(transcript);
    }
  }, [transcript, inputMode]);

  /* Speak question aloud when it changes */
  useEffect(() => {
    if (!interviewerPrompt) return;
    setSubmitted(false);
    setSecondsLeft(questionTimerSeconds);
    setUiState(STATES.AI_SPEAKING);
    setTypedAnswer('');
    stopListening();

    let cancelled = false;

    const delayTimer = setTimeout(async () => {
      if (cancelled) return;
      const voice = await getVoices();
      if (cancelled) return;
      cancelTtsRef.current = speak(interviewerPrompt, {
        rate: 0.92,
        pitch: 1.05,
        volume: 1,
        voice,
        onStart: () => !cancelled && setUiState(STATES.AI_SPEAKING),
        onEnd: () => {
          if (cancelled) return;
          setUiState(STATES.LISTENING);
          if (inputModeRef.current === 'voice') {
            // Automatically start speech recognition when AI finishes speaking
            setTimeout(() => {
              if (!cancelled) {
                startListening().catch(err => console.warn('Auto-start speech recognition failed:', err));
              }
            }, 300);
          }
        },
      });
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(delayTimer);
      window.speechSynthesis?.cancel();
    };
  }, [interviewerPrompt, questionTimerSeconds, startListening, stopListening]);

  /* Difficulty change message */
  useEffect(() => {
    if (prevDifficulty && prevDifficulty !== difficulty) {
      const dir = difficulty === 'Hard' || (difficulty === 'Medium' && prevDifficulty === 'Easy') ? '↑' : '↓';
      setDiffTransitionMsg(`Difficulty ${dir} ${difficulty}`);
      const t = setTimeout(() => setDiffTransitionMsg(''), 3000);
      return () => clearTimeout(t);
    }
    setPrevDifficulty(difficulty);
  }, [difficulty, prevDifficulty]);

  /* Listening state sync */
  useEffect(() => {
    if (inputMode !== 'voice') return;
    if (listening) {
      setUiState(STATES.LISTENING);
    } else {
      setUiState(prev => {
        if (prev === STATES.LISTENING || prev === STATES.TIMEOUT_WARN) {
          return STATES.IDLE;
        }
        return prev;
      });
    }
  }, [listening, inputMode]);

  /* Countdown */
  useEffect(() => {
    if (uiState !== STATES.LISTENING && uiState !== STATES.TIMEOUT_WARN) {
      clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setSecondsLeft(p => {
        if (p <= 1) {
          clearInterval(timerRef.current);
          stopListening();
          if (handleStopRef.current) {
            handleStopRef.current();
          }
          return 0;
        }
        if (p === 16) setUiState(STATES.TIMEOUT_WARN);
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [uiState, stopListening]);

  /* Restore LISTENING state after TIMEOUT_WARN */
  useEffect(() => {
    if (uiState === STATES.TIMEOUT_WARN && secondsLeft > 0 && listening) {
      // keep TIMEOUT_WARN until submit or time up
    }
  }, [uiState, secondsLeft, listening]);

  /* Transcript propagation */
  useEffect(() => {
    if (onTranscriptChange) onTranscriptChange(transcript);
  }, [transcript, onTranscriptChange]);

  const handleStart = async () => {
    if (!microphoneAllowed) return;
    setSubmitted(false);
    await startListening();
  };

  const handleStop = () => {
    stopListening();
    setUiState(STATES.PROCESSING);
    const clean = (typedAnswer || '').trim();
    if (onSubmitAnswer) onSubmitAnswer(clean);
    setSubmitted(true);
    setTimeout(() => { setUiState(STATES.GENERATING); }, 900);
    setTimeout(() => { onAdvanceQuestion?.(); }, 1800);
  };

  // Sync ref to latest handleStop to avoid stale closures in timer
  useEffect(() => {
    handleStopRef.current = handleStop;
  });

  const isAiSpeaking = uiState === STATES.AI_SPEAKING;
  const isListening = uiState === STATES.LISTENING || uiState === STATES.TIMEOUT_WARN;
  const isBusy = uiState === STATES.PROCESSING || uiState === STATES.GENERATING;
  const statusMsg = STATUS_MESSAGES[uiState] || STATUS_MESSAGES[STATES.IDLE];

  return (
    <div className="flex min-h-screen flex-col" style={{ background: '#0c0f1a', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* ── Top bar ── */}
      <div className="flex items-center justify-between border-b px-6 py-3" style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(12,15,26,0.9)' }}>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)' }}>
            <span className="text-sm">⚡</span>
          </div>
          <span className="text-sm font-semibold text-white">Hiera</span>
          <div className="ml-2 flex items-center gap-1.5 rounded-full px-2.5 py-0.5" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-emerald-400">Live</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500">{candidateName}</span>
          <button
            id="end-interview-nav-btn"
            onClick={() => {
              // Stop TTS and mic immediately, then navigate to dashboard
              window.speechSynthesis?.cancel();
              stopListening();
              onEndInterview?.();
            }}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:border-red-500/40 hover:text-red-400"
            style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            End Session
          </button>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className="flex flex-1 gap-0 overflow-hidden">

        {/* ══ LEFT — AI Interviewer ══ */}
        <div className="flex w-72 flex-shrink-0 flex-col gap-4 border-r p-5" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          {/* Avatar */}
          <div className="flex flex-col items-center gap-4 rounded-2xl p-6 text-center" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="relative">
              {isAiSpeaking && (
                <motion.div className="absolute inset-[-8px] rounded-full"
                  animate={{ boxShadow: ['0 0 0 0 rgba(99,102,241,0)', '0 0 0 12px rgba(99,102,241,0.15)', '0 0 0 0 rgba(99,102,241,0)'] }}
                  transition={{ duration: 1.5, repeat: Infinity }} />
              )}
              <div className="flex h-20 w-20 items-center justify-center rounded-full"
                style={{ background: 'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(129,140,248,0.1))', border: '2px solid rgba(99,102,241,0.3)' }}>
                <span className="text-4xl">🤖</span>
              </div>
            </div>
            <div>
              <p className="font-semibold text-white">{interviewerName}</p>
              <p className="mt-0.5 text-xs text-slate-500">AI Interviewer</p>
            </div>
            <div className="flex items-center gap-2">
              <WaveBars active={isAiSpeaking} />
              {!isAiSpeaking && <span className="text-xs text-slate-600">Idle</span>}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={uiState}
                initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                className="rounded-lg px-3 py-1.5 text-xs font-medium"
                style={{ background: isAiSpeaking ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.04)', color: isAiSpeaking ? '#818cf8' : '#64748b' }}>
                {isAiSpeaking ? 'Speaking' : isListening ? 'Listening to you' : isBusy ? 'Processing' : 'Waiting'}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Question card */}
          <div className="flex-1 rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-600">Current Question</p>
            <AnimatePresence mode="wait">
              <motion.p key={interviewerPrompt}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-sm leading-6 text-slate-200">
                {interviewerPrompt}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Tip */}
          <div className="rounded-xl p-4 text-xs leading-5 text-slate-500" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
            💡 Speak naturally. Structure your answer clearly with context, actions, and results.
          </div>
        </div>

        {/* ══ CENTER — Transcript + Mic ══ */}
        <div className="flex flex-1 flex-col">
          {/* Transcript area */}
          <div className="relative flex-1 overflow-auto p-6 flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-600">Your Response</p>
              <div className="flex rounded-lg p-0.5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <button
                  type="button"
                  onClick={() => setInputMode('voice')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${inputMode === 'voice' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  🎙️ Voice
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInputMode('text');
                    stopListening();
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${inputMode === 'text' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  ⌨️ Text
                </button>
              </div>
            </div>

            <div className="flex-1 flex flex-col min-h-0">
              <AnimatePresence mode="wait">
                {inputMode === 'voice' ? (
                  typedAnswer ? (
                    <motion.div
                      key="voice-filled"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="flex-1 min-h-48 rounded-2xl p-5 text-sm leading-7 text-slate-200 overflow-y-auto"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                    >
                      {typedAnswer}
                      {isListening && (
                        <motion.span className="ml-1 inline-block h-4 w-0.5 rounded-full bg-indigo-400 align-middle"
                          animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }} />
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="voice-empty"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="flex-1 min-h-48 flex items-center justify-center rounded-2xl"
                      style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.07)' }}
                    >
                      <p className="text-sm text-slate-600 italic">
                        {uiState === STATES.AI_SPEAKING ? 'Wait for the AI to finish…' : 'Start speaking to see your transcript here'}
                      </p>
                    </motion.div>
                  )
                ) : (
                  <motion.div
                    key="text-input"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="flex-1 flex flex-col min-h-0"
                  >
                    <textarea
                      value={typedAnswer}
                      onChange={(e) => setTypedAnswer(e.target.value)}
                      disabled={isAiSpeaking || isBusy}
                      placeholder="Type your answer here..."
                      className="w-full flex-1 min-h-48 rounded-2xl p-5 text-sm leading-7 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Submitted tick */}
            <AnimatePresence>
              {submitted && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="mt-3 flex items-center gap-2 text-xs text-emerald-400">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  Answer submitted
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <div className="mt-3 rounded-lg px-3 py-2 text-xs text-red-400" style={{ background: 'rgba(239,68,68,0.08)' }}>
                ⚠️ {error}
              </div>
            )}
          </div>

          {/* Mic / Submit controls */}
          <div className="border-t p-6" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <div className="flex flex-col items-center gap-4">
              {inputMode === 'voice' ? (
                <>
                  <MicButton state={uiState} onStart={handleStart} onStop={handleStop} disabled={isAiSpeaking || !microphoneAllowed} />

                  <AnimatePresence mode="wait">
                    <motion.p key={uiState} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="text-xs text-slate-500">
                      {!microphoneAllowed ? '⚠️ Microphone access denied'
                        : isAiSpeaking ? 'Please wait…'
                        : isListening ? 'Click to stop and submit'
                        : isBusy ? 'Processing your answer…'
                        : 'Click mic to start answering'}
                    </motion.p>
                  </AnimatePresence>

                  {isListening && !isBusy && (
                    <button onClick={handleStop}
                      className="rounded-xl border px-6 py-2 text-sm font-medium text-slate-300 transition hover:border-indigo-400/50 hover:text-indigo-300"
                      style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                      Submit Answer
                    </button>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <button
                    onClick={handleStop}
                    disabled={isAiSpeaking || isBusy}
                    className="rounded-2xl py-3.5 px-8 text-sm font-bold text-white transition hover:opacity-90 active:scale-95 disabled:opacity-50"
                    style={{ background: 'linear-gradient(135deg, #4f46e5, #6366f1)', boxShadow: '0 0 20px rgba(99,102,241,0.3)' }}
                  >
                    {isBusy ? 'Processing...' : 'Submit Answer'}
                  </button>
                  <p className="text-[10px] text-slate-500">
                    {isAiSpeaking ? 'Please wait for the AI interviewer to finish speaking' : 'Press Submit when you are finished typing'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ══ RIGHT — Timer + Progress ══ */}
        <div className="flex w-64 flex-shrink-0 flex-col gap-4 border-l p-5" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>

          {/* Timer */}
          <div className="flex flex-col items-center gap-3 rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-600">Time Remaining</p>
            <TimerRing seconds={secondsLeft} total={questionTimerSeconds} />
            <AnimatePresence>
              {secondsLeft <= 15 && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-amber-300"
                  style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)' }}>
                  {secondsLeft <= 8 ? '🔴 Final seconds!' : '⚠️ Wrap up soon'}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Difficulty */}
          <div className="rounded-2xl p-4" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-600">Difficulty</p>
            <DiffBadge diff={difficulty} />
            <AnimatePresence>
              {diffTransitionMsg && (
                <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="mt-2 text-xs text-slate-400">{diffTransitionMsg}</motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Progress */}
          <div className="flex-1 rounded-2xl p-4" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-slate-600">Progress</p>
            <div className="mb-4 flex items-center justify-between text-xs">
              <span className="text-slate-400">Q{currentQuestionIndex} of {totalQuestions}</span>
              <span className="font-semibold text-white">{progress}%</span>
            </div>
            <div className="mb-5 h-1 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg,#6366f1,#818cf8)' }}
                animate={{ width: `${progress}%` }} transition={{ duration: 0.6, ease: 'easeOut' }} />
            </div>
            <ProgressDots current={currentQuestionIndex - 1} total={totalQuestions} />
          </div>
        </div>
      </div>

      {/* ── Bottom status bar ── */}
      <div className="flex items-center justify-between border-t px-6 py-3" style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(12,15,26,0.9)' }}>
        <AnimatePresence mode="wait">
          <motion.div key={uiState} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
            className="flex items-center gap-2">
            <span className="text-base">{statusMsg.icon}</span>
            <span className="text-xs text-slate-400">{statusMsg.text}</span>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {isBusy && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs text-slate-500">
              {[0,1,2].map(i => (
                <motion.div key={i} className="h-1.5 w-1.5 rounded-full bg-indigo-400"
                  animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />
              ))}
              <span>{uiState === STATES.GENERATING ? 'Generating next question' : 'Analyzing response'}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default VoiceInterviewScreen;
