import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.55, ease: 'easeOut' } }),
};

/* ─── Derive a score from answer text length & quality signals ─── */
function scoreAnswer(answer = '') {
  const text = answer.trim();
  if (!text) return 0;
  const words = text.split(/\s+/).length;
  // Rough heuristic: longer answers with keywords score higher
  const keywords = ['because', 'example', 'when', 'how', 'why', 'result', 'approach', 'used', 'implemented', 'solved'];
  const kwHits = keywords.filter(k => text.toLowerCase().includes(k)).length;
  const lengthScore  = Math.min(60, (words / 80) * 60);   // up to 60 pts for length
  const qualityScore = Math.min(40, kwHits * 5);           // up to 40 pts for quality signals
  return Math.round(Math.min(100, Math.max(10, lengthScore + qualityScore)));
}

/* ─── Derive overall score from all per-answer scores ─── */
function computeOverallScore(answers) {
  if (!answers.length) return null;
  const scores = answers.map(a => scoreAnswer(a.answer));
  const avg = scores.reduce((s, n) => s + n, 0) / scores.length;
  return Math.round(avg);
}

/* ─── Derive category sub-scores ─── */
function computeBreakdown(answers, overall) {
  if (!answers.length || overall === null) return null;

  const byCategory = {};
  answers.forEach(a => {
    const cat = a.category || 'General';
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push(scoreAnswer(a.answer));
  });

  // Always show 4 breakdown bars; derive from category averages where available
  const catAvg = cat => {
    const g = byCategory[cat];
    return g ? Math.round(g.reduce((s, n) => s + n, 0) / g.length) : overall;
  };

  return [
    { label: 'Communication Clarity', score: Math.min(100, Math.round((overall + catAvg('Behavioral')) / 2)), color: '#38bdf8' },
    { label: 'Technical Depth',       score: Math.min(100, catAvg('React') || catAvg('JavaScript') || overall), color: '#818cf8' },
    { label: 'Answer Structure',      score: Math.min(100, Math.round(overall * 0.95)), color: '#c084fc' },
    { label: 'Confidence & Pace',     score: Math.min(100, Math.round(overall * 1.02)), color: '#34d399' },
  ];
}

/* ─── Derive strengths & improvements from answers ─── */
function deriveInsights(answers, overall) {
  if (!answers.length || overall === null) {
    return {
      strengths: [],
      improvements: [
        'Complete the interview session to see personalised feedback.',
        'Try speaking a full answer — even 2–3 sentences will score.',
      ],
    };
  }

  const scores = answers.map(a => scoreAnswer(a.answer));
  const answered = answers.filter(a => a.answer?.trim()).length;
  const avgWords = answers.reduce((s, a) => s + (a.answer || '').split(/\s+/).length, 0) / answers.length;
  const hasExamples = answers.some(a => /example|instance|when i|at \w+ (i|we)/i.test(a.answer || ''));
  const hasStructure = answers.some(a => /first|second|finally|in conclusion|to summarize/i.test(a.answer || ''));

  const strengths = [];
  const improvements = [];

  if (overall >= 70) strengths.push('Solid overall response quality across the session.');
  if (avgWords >= 50) strengths.push('Good answer length — you elaborated on your points.');
  if (hasExamples)    strengths.push('You used real examples to support your answers.');
  if (hasStructure)   strengths.push('Good use of structured, sequential reasoning.');
  if (answered === answers.length) strengths.push('You answered every question — great consistency.');

  if (overall < 60)       improvements.push('Work on developing your answers further — aim for 50+ words.');
  if (avgWords < 30)      improvements.push('Add more depth: explain the "why" behind your answers.');
  if (!hasExamples)       improvements.push('Use the STAR method — include concrete examples from experience.');
  if (!hasStructure)      improvements.push('Structure answers clearly: "First… Then… Finally…".');
  if (answered < answers.length) improvements.push(`You skipped ${answers.length - answered} question(s) — try to answer every question.`);
  if (overall < 80 && overall >= 60) improvements.push('Add quantifiable outcomes to make answers more impactful.');

  return {
    strengths:    strengths.length    ? strengths    : ['You completed the session — keep practising!'],
    improvements: improvements.length ? improvements : ['Great performance — focus on consistency in real interviews.'],
  };
}

/* ─── Score bar ─── */
function ScoreMeter({ score, label, color }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400">{label}</span>
        <span className="font-semibold" style={{ color }}>{score}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div initial={{ width: 0 }} animate={{ width: `${score}%` }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
          className="h-full rounded-full" style={{ background: color }} />
      </div>
    </div>
  );
}

/* ─── Per-answer card ─── */
function AnswerCard({ item, index, perScore }) {
  const score = perScore;
  const hasAnswer = item.answer?.trim();
  const scoreColor = !hasAnswer ? '#64748b' : score >= 70 ? '#34d399' : score >= 45 ? '#fbbf24' : '#f87171';
  const feedback = !hasAnswer
    ? 'No answer was recorded for this question.'
    : score >= 70
    ? 'Good depth and structure. Keep developing your examples.'
    : score >= 45
    ? 'Decent response — try to add specific examples and outcomes.'
    : 'Brief answer. Consider using the STAR method for more structure.';

  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
      variants={fadeUp} custom={index * 0.3}
      className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="mb-3 flex items-start justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-slate-500">
            Q{index + 1} · {item.difficulty || 'Medium'} · {item.category || 'General'}
          </span>
          <p className="mt-1 text-sm font-medium text-white">{item.question}</p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
          style={{ background: `${scoreColor}20`, color: scoreColor, border: `1px solid ${scoreColor}40` }}>
          {hasAnswer ? score : '—'}
        </div>
      </div>
      <div className="rounded-xl p-3 text-sm text-slate-300" style={{ background: 'rgba(255,255,255,0.03)' }}>
        {hasAnswer
          ? item.answer
          : <em className="text-slate-500">No answer recorded — you skipped this question.</em>}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        💡 <span className="text-slate-400">{feedback}</span>
      </p>
    </motion.div>
  );
}

/* ─── Empty state (no session data) ─── */
function EmptyState({ navigate }) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-24 text-center">
      <span className="text-6xl">📋</span>
      <div>
        <p className="text-xl font-semibold text-white">No interview data found</p>
        <p className="mt-2 text-sm text-slate-400">Complete a mock interview session first to see your report.</p>
      </div>
      <button onClick={() => {
        localStorage.removeItem('candidate');
        navigate('/');
      }}
        className="rounded-2xl px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
        style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
        Start Mock Interview
      </button>
    </div>
  );
}

/* ══════════════════════════════════════════════ */
/* MAIN DASHBOARD                                 */
/* ══════════════════════════════════════════════ */
export default function DashboardPage() {
  const navigate = useNavigate();
  const candidate = JSON.parse(localStorage.getItem('candidate') || '{}');
  const answers   = JSON.parse(localStorage.getItem('interviewAnswers') || '[]');

  // All derived values computed once from real data — no Math.random()
  const perScores    = useMemo(() => answers.map(a => scoreAnswer(a.answer)), [answers]);
  const overallScore = useMemo(() => computeOverallScore(answers), [answers]);
  const breakdown    = useMemo(() => computeBreakdown(answers, overallScore), [answers, overallScore]);
  const { strengths, improvements } = useMemo(() => deriveInsights(answers, overallScore), [answers, overallScore]);

  const badge =
    overallScore === null   ? { label: 'No Data',        emoji: '📋', color: '#64748b' }
    : overallScore >= 80    ? { label: 'Excellent',      emoji: '🏆', color: '#34d399' }
    : overallScore >= 65    ? { label: 'Ready',          emoji: '✅', color: '#38bdf8' }
    : overallScore >= 45    ? { label: 'Developing',     emoji: '📈', color: '#f59e0b' }
    :                         { label: 'Needs Practice', emoji: '📚', color: '#fbbf24' };

  const displayScore = overallScore ?? 0;
  const hasData = answers.length > 0;

  return (
    <div className="relative min-h-screen" style={{ background: '#050c1a' }}>
      {/* BG */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #2563eb, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)', filter: 'blur(80px)' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <button onClick={() => navigate('/')} className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)' }}>
            <span className="text-lg">⚡</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Hiera
          </span>
        </button>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/landing')}
            className="text-sm text-slate-400 hover:text-slate-200 transition"
          >
            Back to Home
          </button>
          <button
            onClick={() => {
              localStorage.removeItem('candidate');
              localStorage.removeItem('auth');
              navigate('/');
            }}
            className="text-sm text-slate-400 hover:text-red-400 transition"
          >
            Sign Out
          </button>
          <button id="practice-again-btn" onClick={() => {
            // Clear old session data before starting fresh
            localStorage.removeItem('interviewAnswers');
            localStorage.removeItem('candidate');
            navigate('/');
          }}
            className="rounded-2xl px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
            Practice Again
          </button>
        </div>
      </nav>

      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-24 pt-4 md:px-12">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-10 text-center">
          <span className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium text-emerald-300"
            style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)' }}>
            {hasData ? '✅ Interview Complete' : '📋 Session Summary'}
          </span>
          <h1 className="text-3xl font-extrabold text-white md:text-4xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Your Readiness Report
          </h1>
          <p className="mt-2 text-slate-400">
            {candidate.name ? `Great effort, ${candidate.name}!` : 'Great effort!'}{' '}
            {hasData ? "Here's how you performed." : 'Complete an interview to see your score.'}
          </p>
        </motion.div>

        {!hasData ? (
          <EmptyState navigate={navigate} />
        ) : (
          <>
            {/* Score hero */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="mb-8 overflow-hidden rounded-3xl p-8 text-center"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="relative mx-auto flex h-36 w-36 items-center justify-center">
                <svg className="absolute inset-0" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                  <motion.circle cx="60" cy="60" r="54" fill="none" stroke="url(#scoreGrad)" strokeWidth="8"
                    strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 54}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 54 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 54 * (1 - displayScore / 100) }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                    transform="rotate(-90 60 60)" />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="relative z-10">
                  <p className="text-4xl font-extrabold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{displayScore}</p>
                  <p className="text-xs text-slate-400">/ 100</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="text-2xl">{badge.emoji}</span>
                <span className="text-xl font-bold" style={{ color: badge.color }}>{badge.label}</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">Interview Readiness Score</p>

              {/* Meta pills */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {candidate.role && (
                  <span className="rounded-full px-3 py-1 text-xs font-medium text-blue-300"
                    style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.3)' }}>
                    🎯 {candidate.role}
                  </span>
                )}
                <span className="rounded-full px-3 py-1 text-xs font-medium text-slate-300"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  📋 {answers.length} Question{answers.length !== 1 ? 's' : ''}
                </span>
                <span className="rounded-full px-3 py-1 text-xs font-medium text-slate-300"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  ✏️ {answers.filter(a => a.answer?.trim()).length} Answered
                </span>
              </div>
            </motion.div>

            {/* Two-column */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Score breakdown */}
              {breakdown && (
                <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}
                  className="rounded-3xl p-6"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <h2 className="mb-5 font-semibold text-white">Score Breakdown</h2>
                  <div className="flex flex-col gap-4">
                    {breakdown.map(b => <ScoreMeter key={b.label} {...b} />)}
                  </div>
                  <p className="mt-4 text-[11px] text-slate-600">
                    * Scores estimated from answer length and keyword quality signals.
                    Connect your backend evaluator for AI-powered scoring.
                  </p>
                </motion.div>
              )}

              {/* Strengths & improvements */}
              <div className="flex flex-col gap-6">
                <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}
                  className="rounded-3xl p-6"
                  style={{ background: 'rgba(52,211,153,0.04)', border: '1px solid rgba(52,211,153,0.15)' }}>
                  <h2 className="mb-4 font-semibold text-emerald-300">✅ Strengths</h2>
                  <ul className="flex flex-col gap-3">
                    {strengths.map(s => (
                      <li key={s} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="mt-0.5 text-emerald-400">•</span>{s}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4}
                  className="rounded-3xl p-6"
                  style={{ background: 'rgba(251,191,36,0.04)', border: '1px solid rgba(251,191,36,0.15)' }}>
                  <h2 className="mb-4 font-semibold text-amber-300">📈 Areas to Improve</h2>
                  <ul className="flex flex-col gap-3">
                    {improvements.map(s => (
                      <li key={s} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="mt-0.5 text-amber-400">•</span>{s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>

            {/* Q&A Review */}
            <div className="mt-8">
              <h2 className="mb-5 text-lg font-semibold text-white">Answer Review</h2>
              <div className="flex flex-col gap-4">
                {answers.map((item, i) => (
                  <AnswerCard key={i} item={item} index={i} perScore={perScores[i]} />
                ))}
              </div>
            </div>
          </>
        )}

        {/* Actions */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button id="try-again-btn" onClick={() => {
            localStorage.removeItem('interviewAnswers');
            localStorage.removeItem('candidate');
            navigate('/');
          }}
            className="flex-1 rounded-2xl py-4 text-base font-bold text-white transition hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
            🔄 Practice Again
          </button>
          <button onClick={() => navigate('/')}
            className="flex-1 rounded-2xl border py-4 text-base font-medium text-slate-300 transition hover:text-white"
            style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
            ← Back to Home
          </button>
        </motion.div>
      </div>
    </div>
  );
}
