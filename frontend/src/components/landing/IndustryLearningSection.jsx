import { motion } from 'framer-motion';

export default function IndustryLearningSection() {
  return (
    <section className="relative z-10 border-t border-white/5 py-24" id="workflow">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left Column: Explanations */}
          <div>
            <span className="inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400 border border-blue-500/20 mb-3">
              Practice Architecture
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Built Around Modern Tech Interview Workflows
            </h2>
            <p className="mt-6 text-slate-400 leading-relaxed">
              We design our simulations to reflect the actual technical evaluation processes of premier companies. By practicing with real-time feedback, you bridge the gap between static knowledge and conversational precision.
            </p>

            <div className="mt-8 space-y-6">
              {[
                { title: 'Real-World Technical Assessment', desc: 'Simulate high-pressure environments, focusing on code quality, performance design, and dynamic problem communication.' },
                { title: 'Adaptive Readiness Metrics', desc: 'Recalibrate your training path based on instant analytics charting performance scores and domain competency.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-blue-400 text-xs">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: CTA card targeting unsaidtalks hiring page */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-8 border border-white/5 bg-slate-900/10 backdrop-blur-md relative overflow-hidden flex flex-col justify-between"
            style={{ minHeight: '340px' }}
          >
            {/* Ambient background aura */}
            <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-blue-500 to-purple-500 pointer-events-none" />

            <div>
              <span className="inline-block rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                Partner Programs
              </span>
              <h3 className="text-2xl font-extrabold text-white leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Hiring Partner Network
              </h3>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                Are you looking to source verified, interview-ready frontend and software engineering talent prepared under rigorous FAANG-level practice conditions? Discover our partner ecosystem.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="https://unsaidtalks.com/hire-from-us/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-xs font-bold text-white transition hover:scale-102"
                style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}
              >
                🤝 Explore Hiring Network
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
