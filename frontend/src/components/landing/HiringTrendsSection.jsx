import { motion } from 'framer-motion';

const STAT_CARDS = [
  {
    title: 'Frontend Developer Hiring Demand',
    value: 'High',
    trend: '+12.4% YoY',
    color: 'text-green-400',
    desc: 'Demand for expert engineers specialized in performance, bundling, and client systems continues to rise.',
  },
  {
    title: 'AI Engineering Prep Adoption',
    value: '+42.5%',
    trend: 'This Quarter',
    color: 'text-blue-400',
    desc: 'Engineers practicing system integration design using large language models is growing exponentially.',
  },
  {
    title: 'React / Next.js Stack Share',
    value: '68.2%',
    trend: '+4.1% MoM',
    color: 'text-purple-400',
    desc: 'Next.js App Router remains the dominant architecture requested in modern frontend job profiles.',
  },
];

export default function HiringTrendsSection() {
  return (
    <section className="relative z-10 border-t border-white/5 py-24" id="trends">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="mb-16">
          <span className="inline-block rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400 border border-green-500/20 mb-3">
            Hiring Trends
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Hiring Landscape Dashboard
          </h2>
          <p className="mt-4 max-w-xl text-slate-400">
            Real-world tech hiring signals and skills that recruiters are prioritizing today.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STAT_CARDS.map((stat, idx) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="rounded-3xl border border-white/5 bg-slate-900/20 p-6 backdrop-blur-md relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute right-4 top-4 font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                Realtime Signal
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-400">{stat.title}</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className={`text-4xl font-extrabold tracking-tight text-white`} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {stat.value}
                  </span>
                  <span className={`text-xs font-medium ${stat.color}`}>{stat.trend}</span>
                </div>
                <p className="mt-4 text-xs text-slate-400 leading-relaxed">{stat.desc}</p>
              </div>

              {/* Decorative mini Sparkline chart */}
              <div className="mt-6 h-12 w-full flex items-end justify-between gap-1 overflow-hidden">
                {Array.from({ length: 15 }).map((_, i) => {
                  const h = idx === 0
                    ? [40, 50, 45, 60, 55, 70, 65, 80, 75, 90, 85, 95, 90, 100, 95]
                    : idx === 1
                    ? [20, 30, 25, 45, 35, 60, 50, 75, 65, 85, 70, 90, 85, 100, 98]
                    : [50, 48, 55, 52, 60, 58, 65, 62, 70, 68, 75, 72, 80, 82, 85];
                  return (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h[i]}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.02 }}
                      className={`w-full rounded-sm ${
                        idx === 0 ? 'bg-green-500/20 group-hover:bg-green-500/40' : idx === 1 ? 'bg-blue-500/20' : 'bg-purple-500/20'
                      }`}
                    />
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Large Visual Dashboard Element: Demand Breakdown */}
        <div className="mt-8 rounded-3xl border border-white/5 bg-slate-900/10 p-6 md:p-8 backdrop-blur-md">
          <h3 className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Hiring Demand by Topic Category
          </h3>
          <div className="space-y-5">
            {[
              { topic: 'JavaScript Architecture & Core Internals', pct: '88%', fill: 'bg-amber-400' },
              { topic: 'React System Optimization & Lifecycles', pct: '82%', fill: 'bg-cyan-400' },
              { topic: 'Frontend System Design & Asset Pipelines', pct: '75%', fill: 'bg-purple-400' },
              { topic: 'Web Core Vitals & Performance Engineering', pct: '70%', fill: 'bg-rose-400' },
              { topic: 'Behavioral Skills & Leadership Alignment', pct: '64%', fill: 'bg-emerald-400' },
            ].map((item, idx) => (
              <div key={item.topic} className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-300">{item.topic}</span>
                  <span className="text-slate-400">{item.pct} Priority Score</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-950/80 overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: item.pct }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    className={`h-full rounded-full ${item.fill}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
