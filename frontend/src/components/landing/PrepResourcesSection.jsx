import { motion } from 'framer-motion';

const RESOURCES = [
  {
    name: 'LeetCode',
    category: 'Algorithms & Structures',
    difficulty: 'Medium - Hard',
    desc: 'Solve standard algorithmic tasks to prepare for basic coding screening rounds.',
    logo: '💻',
    url: 'https://leetcode.com',
  },
  {
    name: 'Roadmap.sh',
    category: 'Learning Path Guidelines',
    difficulty: 'Beginner - Advanced',
    desc: 'Complete interactive tracks detailing modern frontend technologies and architectures.',
    logo: '🗺️',
    url: 'https://roadmap.sh',
  },
  {
    name: 'Frontend Mentor',
    category: 'Practical UI Builds',
    difficulty: 'Medium',
    desc: 'Build real-world HTML, CSS, and React application components matching designs.',
    logo: '🎯',
    url: 'https://frontendmentor.io',
  },
  {
    name: 'NeetCode',
    category: 'Targeted DSA Practice',
    difficulty: 'Medium - Hard',
    desc: 'Follow curated coding playlists categorized by topic to maximize memory retention.',
    logo: '🚀',
    url: 'https://neetcode.io',
  },
  {
    name: 'GeeksforGeeks',
    category: 'Theory & System Reference',
    difficulty: 'Easy - Medium',
    desc: 'Read core documentation on computer science foundations and interview coding sheets.',
    logo: '📚',
    url: 'https://geeksforgeeks.org',
  },
  {
    name: 'InterviewBit',
    category: 'Time-Boxed Simulation',
    difficulty: 'Medium',
    desc: 'Practice coding questions under timed conditions to simulate standard tech rounds.',
    logo: '⏱️',
    url: 'https://interviewbit.com',
  },
];

export default function PrepResourcesSection() {
  return (
    <section className="relative z-10 border-t border-white/5 py-24 bg-slate-950/20" id="resources">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="mb-16 text-center">
          <span className="inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400 border border-cyan-500/20 mb-3">
            External Resources
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Recommended Preparation Platforms
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-slate-400">
            Augment your real-time mock interviews with these industry-leading study resources.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((res, idx) => (
            <motion.div
              key={res.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="group rounded-3xl border border-white/5 bg-slate-900/30 p-6 flex flex-col justify-between hover:border-white/10 hover:bg-slate-900/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-xl">
                    {res.logo}
                  </div>
                  <span className="rounded-full bg-slate-950 border border-white/5 px-2.5 py-0.5 text-[10px] font-semibold text-slate-400">
                    {res.difficulty}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                  {res.name}
                </h3>
                <p className="text-xs text-blue-400/90 font-medium mt-1">
                  {res.category}
                </p>
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  {res.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition"
                >
                  Visit Platform →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
