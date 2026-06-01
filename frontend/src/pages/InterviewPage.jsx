import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import VoiceInterviewScreen from '../components/VoiceInterviewScreen';
import {
  buildInterviewSession,
  getNextAdaptiveQuestion,
  suggestNextDifficulty,
} from '../data/frontendQuestionBank.js';


const TOTAL = 5;

// Build a balanced 5-question session at Medium difficulty on mount
function createSession(difficulty = 'Medium') {
  const qs = buildInterviewSession({ difficulty, count: TOTAL });
  // Fallback to Medium if not enough questions at chosen difficulty
  return qs.length === TOTAL ? qs : buildInterviewSession({ difficulty: 'Medium', count: TOTAL });
}

/* ── Placeholder API calls (replace with real fetch) ── */
async function startInterview(candidateData) {
  // POST /api/interview/start
  await new Promise(r => setTimeout(r, 600));
  return { sessionId: `sess_${Date.now()}`, status: 'started' };
}

async function getNextQuestion(sessionId, index) {
  // POST /api/interview/question  { sessionId }
  await new Promise(r => setTimeout(r, 500));
  return SAMPLE_QUESTIONS[index % SAMPLE_QUESTIONS.length];
}

async function submitAnswer(sessionId, question, answer, difficulty) {
  // POST /api/interview/answer  { sessionId, question, answer }
  await new Promise(r => setTimeout(r, 300));
  return { success: true };
}

async function getFinalReport(sessionId) {
  // GET /api/interview/report?sessionId=...
  await new Promise(r => setTimeout(r, 400));
  return { reportId: sessionId };
}

/* ── Loading screen ── */
function LoadingScreen({ message, sub }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6" style={{ background: '#0c0f1a' }}>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-5">
        <div className="relative">
          <motion.div className="absolute inset-0 rounded-full"
            animate={{ boxShadow: ['0 0 0 0 rgba(99,102,241,0)', '0 0 0 20px rgba(99,102,241,0.15)', '0 0 0 0 rgba(99,102,241,0)'] }}
            transition={{ duration: 1.8, repeat: Infinity }} />
          <div className="flex h-20 w-20 items-center justify-center rounded-full"
            style={{ background: 'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(129,140,248,0.12))', border: '2px solid rgba(99,102,241,0.3)' }}>
            <span className="text-4xl">🤖</span>
          </div>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-white">{message}</p>
          {sub && <p className="mt-1 text-sm text-slate-500">{sub}</p>}
        </div>
        <div className="flex gap-1.5">
          {[0,1,2].map(i => (
            <motion.div key={i} className="h-1.5 w-1.5 rounded-full bg-indigo-400"
              animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.2 }} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function InterviewPage() {
  const navigate = useNavigate();
  const candidate = JSON.parse(localStorage.getItem('candidate') || '{}');

  // Pick starting difficulty from candidate profile (default Medium)
  const startDiff = (['Easy','Medium','Hard'].includes(candidate.difficulty))
    ? candidate.difficulty : 'Medium';

  const [phase, setPhase] = useState('loading');
  const [sessionId, setSessionId] = useState(null);
  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [currentDifficulty, setCurrentDifficulty] = useState(startDiff);
  const [askedIds, setAskedIds] = useState([]);
  const answersRef = useRef([]);

  /* Start interview on mount */
  useEffect(() => {
    (async () => {
      const session = await startInterview(candidate);
      setSessionId(session.sessionId);

      // Build the full session question list upfront
      const questions = createSession(startDiff);
      setSessionQuestions(questions);
      setAskedIds(questions.map(q => q.id));
      setPhase('interview');
    })();
  }, []);

  // Derived: current question from the session list
  const currentQ = sessionQuestions[qIndex] || null;

  const handleSubmitAnswer = async (answer) => {
    if (!currentQ) return;
    const entry = { question: currentQ.question, answer, difficulty: currentQ.difficulty, category: currentQ.category };
    answersRef.current.push(entry);
    // Persist incrementally
    localStorage.setItem('interviewAnswers', JSON.stringify(answersRef.current));
    await submitAnswer(sessionId, currentQ.question, answer, currentQ.difficulty);
  };

  const handleAdvance = async () => {
    const next = qIndex + 1;
    if (next >= TOTAL) {
      handleEndInterview();
      return;
    }
    // Adaptive: adjust difficulty based on last score (placeholder score = 70)
    // Replace 70 with your actual scoring result from the backend
    const PLACEHOLDER_LAST_SCORE = 70;
    const newDiff = suggestNextDifficulty({
      currentDifficulty,
      score: PLACEHOLDER_LAST_SCORE,
    });
    setCurrentDifficulty(newDiff);

    // Try to get an adaptive question not yet asked
    const adaptive = getNextAdaptiveQuestion({
      currentDifficulty: newDiff,
      lastScore: PLACEHOLDER_LAST_SCORE,
      askedIds,
    });

    if (adaptive) {
      // Replace the upcoming session slot with the adaptive question
      setSessionQuestions(prev => {
        const updated = [...prev];
        updated[next] = adaptive.question;
        return updated;
      });
      setAskedIds(prev => [...prev, adaptive.question.id]);
    }

    setQIndex(next);
  };

  // Called by End Session button OR after the last question
  const handleEndInterview = async () => {
    setPhase('ending');
    localStorage.setItem('sessionId', sessionId || `sess_${Date.now()}`);
    // Fire-and-forget — don't await; navigate immediately
    getFinalReport(sessionId).catch(() => {});
    navigate('/dashboard');
  };

  if (phase === 'loading' || !currentQ) {
    return <LoadingScreen message="Preparing your interview…" sub="AI Interviewer is getting ready" />;
  }

  if (phase === 'ending') {
    return <LoadingScreen message="Wrapping up…" sub="Generating your readiness report" />;
  }

  return (
    <VoiceInterviewScreen
      interviewerName="Alex"
      candidateName={candidate.name || 'Candidate'}
      interviewerPrompt={currentQ.question}
      difficulty={currentQ.difficulty}
      currentQuestionIndex={qIndex + 1}
      totalQuestions={TOTAL}
      questionTimerSeconds={90}
      onTranscriptChange={() => {}}
      onSubmitAnswer={handleSubmitAnswer}
      onAdvanceQuestion={handleAdvance}
      onEndInterview={handleEndInterview}
    />
  );
}
