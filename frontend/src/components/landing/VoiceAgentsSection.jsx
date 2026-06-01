import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AGENTS = [
  {
    id: 'sarah',
    name: 'Sarah Chen',
    title: 'Principal Engineer at Google',
    avatar: '👩‍💻',
    personality: 'Rigorous & Precise',
    description: 'Specializes in deep JavaScript optimization, core web vitals, and scalable system architecture. Expect detailed follow-up questions.',
    voicePreview: 'FAANG-style technical interview with a focus on web performance and system design.',
    tags: ['Google Mode', 'Technical Deep-dive'],
    voiceType: 'Professional & Direct',
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    title: 'CTO & Co-founder at YC Tech',
    avatar: '👨‍💻',
    personality: 'Fast-paced & Practical',
    description: 'Focuses on agile problem-solving, product intuition, React state management, and rapid feature delivery. Evaluates speed and adaptivity.',
    voicePreview: 'Startup-style interactive round testing framework execution and pragmatic architecture.',
    tags: ['Startup Mode', 'React / Next.js Specialist'],
    voiceType: 'Energetic & Collaborative',
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    title: 'VP of People & HR Partner',
    avatar: '👩‍💼',
    personality: 'Empathetic & Observant',
    description: 'Evaluates culture fit, behavioral alignment, conflict resolution, and leadership principles. Focuses on STAR methodology.',
    voicePreview: 'HR behavioral assessment covering past projects, leadership, and collaboration scenarios.',
    tags: ['HR Behavioral Round', 'STAR Method Coach'],
    voiceType: 'Warm & Calibrating',
  },
];

export default function VoiceAgentsSection() {
  const [selectedAgent, setSelectedAgent] = useState(AGENTS[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="relative z-10 border-t border-white/5 py-24" id="agents">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="mb-16 flex flex-col items-center justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400 border border-blue-500/20 mb-3">
              Adaptive Personalities
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Meet Your AI Interviewers
            </h2>
            <p className="mt-4 max-w-xl text-slate-400">
              Select an agent with a tailored personality, interview focus, and communication style.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-slate-900/60 border border-white/5 px-4 py-2 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span>Powered by ElevenLabs Voice AI</span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: List of Agents */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {AGENTS.map((agent) => {
              const isSelected = selectedAgent.id === agent.id;
              return (
                <button
                  key={agent.id}
                  onClick={() => {
                    setSelectedAgent(agent);
                    setIsPlaying(false);
                  }}
                  className={`group flex items-start gap-4 rounded-2xl p-5 text-left transition-all duration-300 border ${
                    isSelected
                      ? 'bg-slate-900/80 border-blue-500/40 shadow-lg shadow-blue-500/5'
                      : 'bg-slate-900/30 border-white/5 hover:bg-slate-900/50 hover:border-white/10'
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-2xl group-hover:scale-105 transition-transform duration-300">
                    {agent.avatar}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white text-base">{agent.name}</h3>
                      {agent.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] text-slate-400 font-medium">
                          {tag.split(' ')[0]}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-400">{agent.title}</p>
                    <p className="text-xs text-blue-400 font-medium flex items-center gap-1.5 mt-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                      {agent.personality}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Interactive Waveform View */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-white/5 bg-slate-900/20 p-8 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
              {/* Background gradient orb */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/5 blur-3xl" />
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{selectedAgent.name}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">{selectedAgent.title}</p>
                  </div>
                  <div className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300 border border-blue-500/15">
                    {selectedAgent.voiceType}
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedAgent.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedAgent.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/5 bg-white/5 px-3 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Waveform Section */}
              <div className="mt-12 rounded-2xl bg-slate-950/60 border border-white/5 p-6 flex flex-col items-center justify-center gap-4">
                <div className="flex h-16 items-center justify-center gap-1.5 w-full max-w-xs">
                  {Array.from({ length: 24 }).map((_, idx) => {
                    const animationDelay = `${idx * 0.08}s`;
                    return (
                      <motion.div
                        key={idx}
                        animate={
                          isPlaying
                            ? { height: ['15%', '85%', '15%'] }
                            : { height: ['10%', '10%'] }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 1.2,
                          ease: 'easeInOut',
                        }}
                        style={{
                          animationDelay,
                          minWidth: '4px',
                          borderRadius: '9999px',
                        }}
                        className={`w-1 rounded-full transition-colors duration-500 ${
                          isPlaying ? 'bg-blue-500' : 'bg-slate-700'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="text-center">
                  <p className="text-xs text-slate-500 font-mono">
                    {isPlaying ? 'PLAYING AUDIO SIMULATION...' : 'PREVIEW INTERVIEW VOICE'}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 italic max-w-sm">
                    "{selectedAgent.voicePreview}"
                  </p>
                </div>

                <button
                  onClick={togglePlayback}
                  className="mt-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:scale-105 flex items-center gap-2 border border-blue-500/20"
                  style={{
                    background: isPlaying
                      ? 'rgba(239, 68, 68, 0.15)'
                      : 'linear-gradient(135deg, rgba(37,99,235,0.2), rgba(124,58,237,0.2))',
                  }}
                >
                  {isPlaying ? '⏸ Stop Sample' : '▶ Play Sample'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
