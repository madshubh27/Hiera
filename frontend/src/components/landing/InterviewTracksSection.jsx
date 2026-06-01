import { motion } from 'framer-motion';

const TRACKS = [
  {
    title: 'FAANG Frontend Interview',
    difficulty: 'Hard',
    duration: '45 mins',
    style: 'Deep JS internals, rendering pipeline, custom hooks implementation',
    personality: 'Sarah Chen (Google)',
    color: 'from-orange-500/20 to-rose-500/20 border-rose-500/20 text-rose-400',
  },
  {
    title: 'Startup Frontend Interview',
    difficulty: 'Medium',
    duration: '35 mins',
    style: 'React performance tuning, client state layout, rapid product implementation scenarios',
    personality: 'Marcus Vance (CTO)',
    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/20 text-emerald-400',
  },
  {
    title: 'React Developer Interview',
    difficulty: 'Easy - Medium',
    duration: '30 mins',
    style: 'Hook lifecycles, virtual DOM rendering mechanics, context APIs, state management',
    personality: 'Marcus Vance (CTO)',
    color: 'from-blue-500/20 to-indigo-500/20 border-blue-500/20 text-blue-400',
  },
  {
    title: 'Frontend System Design',
    difficulty: 'Hard',
    duration: '50 mins',
    style: 'Component architecture, build tooling setups, large-scale caching strategies, asset pipeline layouts',
    personality: 'Sarah Chen (Google)',
    color: 'from-purple-500/20 to-fuchsia-500/20 border-purple-500/20 text-purple-400',
  },
  {
    title: 'Behavioral HR Round',
    difficulty: 'Easy',
    duration: '25 mins',
    style: 'Conflict resolution, core leadership principles, collaboration scenarios, alignment checks',
    personality: 'Elena Rostova (HR Partner)',
    color: 'from-amber-500/20 to-yellow-500/20 border-amber-500/20 text-amber-400',
  },
];

export default function InterviewTracksSection({ onStartSetup }) {
  return (
    <section className="relative z-10 border-t border-white/5 py-24 bg-slate-950/20" id="tracks">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="mb-16 text-center">
          <span className="inline-block rounded-full bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-400 border border-purple-500/20 mb-3">
            Curated Tracks
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Choose Your Interview Track
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-slate-400">
            Target specific interview styles designed around actual hiring standards.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((track, index) => (
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group flex flex-col justify-between rounded-3xl border border-white/5 bg-slate-900/30 p-6 backdrop-blur-md hover:border-white/10 hover:bg-slate-900/50 transition-all duration-300 relative overflow-hidden"
            >
              {/* Corner gradient blur decoration */}
              <div className="pointer-events-none absolute -right-12 -bottom-12 h-24 w-24 rounded-full bg-white/[0.02] group-hover:bg-white/[0.04] transition-colors duration-300 blur-xl" />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${track.color}`}>
                    {track.difficulty}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">⏱️ {track.duration}</span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors duration-300" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {track.title}
                </h3>

                <div className="mt-4 space-y-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Question Focus</span>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{track.style}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Interviewer Agent</span>
                    <p className="text-xs text-blue-300 font-medium mt-0.5">{track.personality}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5">
                <button
                  onClick={() => onStartSetup(track.title)}
                  className="w-full rounded-xl bg-white/5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10 flex items-center justify-center gap-1.5"
                >
                  Configure Profile & Start
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
