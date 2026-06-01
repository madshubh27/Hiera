import { motion } from 'framer-motion';

const ARTICLES = [
  {
    category: 'Interview Strategy',
    readTime: '4 min read',
    title: "Mastering the 'Virtual DOM' Architectural Questions",
    desc: 'How to explain diffing algorithms, batch updates, and fiber scheduling in high-pressure technical interviews.',
    date: 'June 01, 2026',
    author: 'Sarah Chen',
  },
  {
    category: 'System Design',
    readTime: '6 min read',
    title: 'Designing Large-Scale Asset Bundling and Module Loading Pipelines',
    desc: 'Deep dive into Webpack vs Vite, Tree Shaking, Code Splitting, and Dynamic Imports in frontend design rounds.',
    date: 'May 28, 2026',
    author: 'Hiera Labs',
  },
  {
    category: 'Career Insights',
    readTime: '3 min read',
    title: 'Why Top Tech Companies Are Rejecting Leetcode-only candidates',
    desc: 'Recruiters are shifting focus to architectural depth, performance optimization, and practical system assembly.',
    date: 'May 25, 2026',
    author: 'Elena Rostova',
  },
];

export default function NewsInsightsSection() {
  return (
    <section className="relative z-10 border-t border-white/5 py-24 bg-slate-950/10" id="insights">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400 border border-blue-500/20 mb-3">
              Guides & Updates
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Insights & Prep Tips
            </h2>
            <p className="mt-4 max-w-xl text-slate-400">
              Expert articles and guides to help you navigate modern frontend interview patterns.
            </p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {ARTICLES.map((article, idx) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group flex flex-col justify-between rounded-3xl border border-white/5 bg-slate-900/20 p-6 hover:border-white/10 hover:bg-slate-900/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4 font-semibold">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors duration-300 line-clamp-2 leading-snug" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {article.title}
                </h3>
                <p className="mt-3 text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {article.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
                <span>By {article.author}</span>
                <span>{article.date}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
