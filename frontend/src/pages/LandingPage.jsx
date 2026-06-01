import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import VoiceAgentsSection from '../components/landing/VoiceAgentsSection';
import InterviewTracksSection from '../components/landing/InterviewTracksSection';
import HiringTrendsSection from '../components/landing/HiringTrendsSection';
import NewsInsightsSection from '../components/landing/NewsInsightsSection';
import PrepResourcesSection from '../components/landing/PrepResourcesSection';
import IndustryLearningSection from '../components/landing/IndustryLearningSection';

const features = [
  {
    icon: '🎙️',
    title: 'AI Voice Interviews',
    desc: 'Real-time voice interaction with an adaptive AI interviewer that listens, responds, and evaluates.',
  },
  {
    icon: '🧠',
    title: 'Adaptive Questioning',
    desc: 'Questions dynamically adjust in difficulty based on your answers — just like real interviews.',
  },
  {
    icon: '📊',
    title: 'Readiness Scoring',
    desc: 'Get a detailed AI-generated readiness report with strengths, gaps, and improvement tips.',
  },
  {
    icon: '⚡',
    title: 'Instant Feedback',
    desc: 'Receive per-answer evaluation scores and coaching feedback the moment you finish.',
  },
  {
    icon: '🎯',
    title: 'Role-Specific Prep',
    desc: 'Upload your resume and job description for a hyper-personalized mock interview.',
  },
  {
    icon: '🔒',
    title: 'Private & Secure',
    desc: 'Your data stays local. No audio stored. Completely private practice environment.',
  },
];

const stats = [
  { value: '10K+', label: 'Interviews Conducted' },
  { value: '94%', label: 'Readiness Improvement' },
  { value: '3x', label: 'Interview Confidence Boost' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' } }),
};

export default function LandingPage() {
  const navigate = useNavigate();

  const handleStartInterview = () => {
    const auth = localStorage.getItem('auth');
    if (!auth) {
      navigate('/login');
      return;
    }
    const candidate = localStorage.getItem('candidate');
    if (!candidate) {
      navigate('/setup');
      return;
    }
    navigate('/interview');
  };

  const handleStartSetupWithTrack = (trackTitle) => {
    let mappedRole = 'Frontend Developer';
    if (trackTitle.includes('System Design')) {
      mappedRole = 'System Design Engineer';
    } else if (trackTitle.includes('Behavioral')) {
      mappedRole = 'Other';
    } else if (trackTitle.includes('React')) {
      mappedRole = 'Frontend Developer';
    }
    localStorage.setItem('preselectedRole', mappedRole);
    handleStartInterview();
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ background: '#050c1a' }}>
      {/* Background orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #2563eb 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #0891b2 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)' }}>
            <span className="text-lg">⚡</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Hiera
          </span>
        </div>
        <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#how" className="transition hover:text-white">How It Works</a>
          <a href="#agents" className="transition hover:text-white">AI Agents</a>
          <a href="#tracks" className="transition hover:text-white">Tracks</a>
          <a href="#trends" className="transition hover:text-white">Hiring Trends</a>
          <a href="#insights" className="transition hover:text-white">Insights</a>
        </div>
        <div className="flex items-center gap-4">
          {localStorage.getItem('auth') ? (
            <>
              <button
                onClick={() => {
                  localStorage.removeItem('candidate');
                  navigate('/setup');
                }}
                className="text-xs text-slate-400 hover:text-slate-200 transition"
              >
                Reset Profile
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem('candidate');
                  localStorage.removeItem('auth');
                  window.location.reload();
                }}
                className="text-xs text-slate-400 hover:text-red-400 transition"
              >
                Sign Out
              </button>
              <button
                onClick={handleStartInterview}
                className="rounded-full px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
                Start Interview
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="rounded-full px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-20 text-center md:px-12">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium text-cyan-300"
            style={{ borderColor: 'rgba(56,189,248,0.3)', background: 'rgba(56,189,248,0.08)' }}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            Powered by Gemini AI
          </span>
        </motion.div>

        <motion.h1
          initial="hidden" animate="visible" variants={fadeUp} custom={1}
          className="mx-auto max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-white md:text-7xl"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Ace Your Next Interview with{' '}
          <span style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            AI Precision
          </span>
        </motion.h1>

        <motion.p
          initial="hidden" animate="visible" variants={fadeUp} custom={2}
          className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-slate-400">
          Practice with a real-time AI voice interviewer that adapts to your skill level, evaluates your answers instantly, and prepares you for any technical or behavioral interview.
        </motion.p>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            id="start-mock-interview-btn"
            onClick={handleStartInterview}
            className="group relative overflow-hidden rounded-2xl px-8 py-4 text-base font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', boxShadow: '0 0 40px rgba(37,99,235,0.4)' }}>
            <span className="relative z-10 flex items-center gap-2">
              🎙️ Start Mock Interview
            </span>
            <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: 'linear-gradient(135deg, #1d4ed8, #6d28d9)' }} />
          </button>
          <a href="#how"
            className="flex items-center gap-2 rounded-2xl border px-8 py-4 text-base font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
            See How It Works →
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{s.value}</p>
              <p className="mt-1 text-xs text-slate-500">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Hero visual */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mx-auto mt-20 max-w-4xl overflow-hidden rounded-3xl border"
          style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)', boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }}>
          <div className="flex items-center gap-2 border-b px-5 py-4" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <div className="h-3 w-3 rounded-full bg-rose-500/70" />
            <div className="h-3 w-3 rounded-full bg-amber-500/70" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/70" />
            <span className="ml-3 text-xs text-slate-600">Hiera — Live Session</span>
          </div>
          <div className="grid gap-0 p-6 sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center gap-6 border-r p-6" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full"
                style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)', boxShadow: '0 0 60px rgba(56,189,248,0.4)' }}>
                <div className="absolute inset-3 animate-pulse rounded-full" style={{ background: 'rgba(5,12,26,0.7)' }} />
                <span className="relative z-10 text-4xl">🤖</span>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="animate-bounce rounded-full bg-cyan-400"
                    style={{ width: 6, height: 6 + i * 4, animationDelay: `${i * 120}ms` }} />
                ))}
              </div>
              <p className="text-xs text-slate-500">AI Interviewer · Speaking...</p>
            </div>
            <div className="flex flex-col justify-center gap-4 p-6">
              <div className="rounded-2xl p-4" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <p className="text-xs text-slate-500">AI Question</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  "Walk me through how you'd design a scalable notification system for 10M users."
                </p>
              </div>
              <div className="rounded-2xl p-4" style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)' }}>
                <p className="text-xs text-blue-400">Your Answer · Transcribing...</p>
                <p className="mt-2 text-sm text-slate-300">I'd start with a message queue like Kafka...</p>
                <div className="mt-2 flex gap-1">
                  {[0, 1, 2].map(i => (
                    <span key={i} className="animate-pulse h-1.5 w-1.5 rounded-full bg-blue-400"
                      style={{ animationDelay: `${i * 200}ms` }} />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full w-3/5 rounded-full" style={{ background: 'linear-gradient(90deg, #38bdf8, #818cf8)' }} />
                </div>
                <span className="text-xs text-slate-500">Q3/5</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-12">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="mb-16 text-center">
          <h2 className="text-4xl font-extrabold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Everything you need to{' '}
            <span style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              land the job
            </span>
          </h2>
          <p className="mt-4 text-slate-400">Designed for engineers, PMs, designers, and every role in between.</p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div key={f.title} initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} custom={i * 0.5}
              className="group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: 'radial-gradient(circle at top left, rgba(56,189,248,0.06), transparent 70%)' }} />
              <div className="mb-4 text-4xl">{f.icon}</div>
              <h3 className="text-base font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative z-10 mx-auto max-w-5xl px-6 py-24 md:px-12">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="mb-16 text-center">
          <h2 className="text-4xl font-extrabold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            How It Works
          </h2>
          <p className="mt-4 text-slate-400">From setup to results in under 3 minutes.</p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-4">
          {[
            { step: '01', title: 'Set Up Profile', desc: 'Enter your name, role, and upload your resume.' },
            { step: '02', title: 'Start Interview', desc: 'AI asks voice questions tailored to your role.' },
            { step: '03', title: 'Answer Live', desc: 'Speak naturally — AI transcribes in real time.' },
            { step: '04', title: 'Get Scored', desc: 'Receive detailed readiness report instantly.' },
          ].map((item, i) => (
            <motion.div key={item.step} initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} custom={i * 0.5} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl font-bold text-white text-lg"
                style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
                {item.step}
              </div>
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Voice Agents */}
      <VoiceAgentsSection />

      {/* Interview Tracks */}
      <InterviewTracksSection onStartSetup={handleStartSetupWithTrack} />

      {/* Hiring Trends */}
      <HiringTrendsSection />

      {/* News & Insights */}
      <NewsInsightsSection />

      {/* Prep Resources */}
      <PrepResourcesSection />

      {/* Industry Learning */}
      <IndustryLearningSection />

      {/* CTA Banner */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24 md:px-12">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="relative overflow-hidden rounded-3xl p-12 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.2), rgba(124,58,237,0.2))', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="absolute inset-0 opacity-30"
            style={{ background: 'radial-gradient(circle at center, rgba(56,189,248,0.15), transparent 70%)' }} />
          <h2 className="relative text-3xl font-extrabold text-white md:text-4xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Ready to crush your interview?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-slate-300">
            Start practicing now — completely free. No account needed.
          </p>
          <button
            id="cta-start-btn"
            onClick={handleStartInterview}
            className="relative mt-8 inline-flex items-center gap-2 rounded-2xl px-10 py-4 text-base font-bold text-white transition hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', boxShadow: '0 0 40px rgba(37,99,235,0.4)' }}>
            🚀 Start Mock Interview — Free
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t px-6 py-8 text-center text-xs text-slate-600"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <p>© 2026 Hiera. Built with Gemini AI.</p>
      </footer>
    </div>
  );
}
