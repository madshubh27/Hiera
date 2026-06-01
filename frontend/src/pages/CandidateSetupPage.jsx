import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const ROLES = [
  'Software Engineer', 'Frontend Developer', 'Backend Developer',
  'Full Stack Developer', 'Product Manager', 'Data Scientist',
  'Machine Learning Engineer', 'DevOps Engineer', 'UI/UX Designer',
  'Data Analyst', 'System Design Engineer', 'Other',
];

const inputClass =
  'w-full rounded-2xl border bg-white/5 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20';
const borderStyle = { borderColor: 'rgba(255,255,255,0.1)' };

function Field({ label, children, hint }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium uppercase tracking-widest text-slate-400">{label}</label>
      {children}
      {hint && <p className="text-xs text-slate-600">{hint}</p>}
    </div>
  );
}

export default function CandidateSetupPage() {
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const auth = JSON.parse(localStorage.getItem('auth') || '{}');

  useEffect(() => {
    const storedAuth = localStorage.getItem('auth');
    if (!storedAuth) {
      navigate('/login', { replace: true });
      return;
    }
    const candidate = localStorage.getItem('candidate');
    if (candidate) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const [form, setForm] = useState({
    name: auth.name || '',
    email: auth.email || '',
    role: localStorage.getItem('preselectedRole') || '',
    jobDescription: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [dragOver, setDragOver] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0] || e.target?.files?.[0];
    if (file) setResumeFile(file);
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Full name is required';
    if (!form.email.trim()) err.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Enter a valid email';
    if (!form.role) err.role = 'Please select a target role';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const candidate = {
      ...form,
      resumeName: resumeFile?.name || null,
      startedAt: new Date().toISOString(),
    };
    localStorage.setItem('candidate', JSON.stringify(candidate));
    navigate('/');
  };

  return (
    <div className="relative min-h-screen" style={{ background: '#050c1a' }}>
      {/* BG */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-0 h-[500px] w-[500px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #2563eb, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full opacity-10"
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
        <div className="flex items-center gap-2">
          {['Setup', 'Interview', 'Results'].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i === 0 ? 'text-white' : 'text-slate-600'}`}
                style={{ background: i === 0 ? 'linear-gradient(135deg,#2563eb,#7c3aed)' : 'rgba(255,255,255,0.05)' }}>
                {i + 1}
              </div>
              <span className={`hidden text-xs sm:block ${i === 0 ? 'text-white' : 'text-slate-600'}`}>{step}</span>
              {i < 2 && <div className="h-px w-6 bg-slate-800" />}
            </div>
          ))}
        </div>
      </nav>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-2xl px-6 pb-24 pt-8 md:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="mb-8 text-center">
            <span className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium text-cyan-300"
              style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)' }}>
              Step 1 of 3
            </span>
            <h1 className="text-3xl font-extrabold text-white md:text-4xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Set Up Your Interview
            </h1>
            <p className="mt-3 text-slate-400">Tell us about yourself so we can personalize your mock interview.</p>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl p-6 md:p-8"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex flex-col gap-6">
              {/* Name */}
              <Field label="Full Name">
                <input id="candidate-name" type="text" placeholder="e.g. Subhanshu Singh"
                  value={form.name} onChange={set('name')}
                  className={inputClass} style={borderStyle} />
                {errors.name && <p className="text-xs text-rose-400">{errors.name}</p>}
              </Field>

              {/* Email */}
              <Field label="Email Address">
                <input id="candidate-email" type="email" placeholder="you@example.com"
                  value={form.email} onChange={set('email')}
                  className={inputClass} style={borderStyle} />
                {errors.email && <p className="text-xs text-rose-400">{errors.email}</p>}
              </Field>

              {/* Role */}
              <Field label="Target Role">
                <select id="candidate-role" value={form.role} onChange={set('role')}
                  className={inputClass + ' cursor-pointer'} style={borderStyle}>
                  <option value="" disabled>Select your target role...</option>
                  {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                {errors.role && <p className="text-xs text-rose-400">{errors.role}</p>}
              </Field>

              {/* Resume Upload */}
              <Field label="Resume (Optional)" hint="PDF, DOC, or DOCX · Max 5MB">
                <div
                  id="resume-dropzone"
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleFileDrop}
                  onClick={() => fileRef.current?.click()}
                  className="cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200"
                  style={{
                    borderColor: dragOver ? 'rgba(56,189,248,0.6)' : 'rgba(255,255,255,0.1)',
                    background: dragOver ? 'rgba(56,189,248,0.05)' : 'rgba(255,255,255,0.02)',
                  }}>
                  <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" className="hidden"
                    onChange={handleFileDrop} />
                  <AnimatePresence mode="wait">
                    {resumeFile ? (
                      <motion.div key="file" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }} className="flex flex-col items-center gap-2">
                        <span className="text-3xl">📄</span>
                        <p className="text-sm font-medium text-emerald-300">{resumeFile.name}</p>
                        <button type="button" onClick={(e) => { e.stopPropagation(); setResumeFile(null); }}
                          className="text-xs text-slate-500 hover:text-rose-400 transition">Remove</button>
                      </motion.div>
                    ) : (
                      <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-2">
                        <span className="text-3xl opacity-40">📎</span>
                        <p className="text-sm text-slate-400">
                          <span className="font-medium text-blue-400">Click to upload</span> or drag & drop
                        </p>
                        <p className="text-xs text-slate-600">PDF, DOC, DOCX</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Field>

              {/* Job Description */}
              <Field label="Job Description (Optional)" hint="Paste the JD for a highly targeted interview.">
                <textarea id="job-description" rows={5} placeholder="Paste the job description here..."
                  value={form.jobDescription} onChange={set('jobDescription')}
                  className={inputClass + ' resize-none'} style={borderStyle} />
              </Field>

              {/* Submit */}
              <motion.button
                id="start-interview-btn"
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-2 w-full rounded-2xl py-4 text-base font-bold text-white shadow-lg transition"
                style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', boxShadow: '0 0 30px rgba(37,99,235,0.3)' }}>
                🎙️ Start Interview Session →
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
