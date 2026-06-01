import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (auth) {
      const candidate = localStorage.getItem('candidate');
      if (candidate) {
        navigate('/', { replace: true });
      } else {
        navigate('/setup', { replace: true });
      }
    }
  }, [navigate]);

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    if (isSignUp && !form.name.trim()) {
      errs.name = 'Full name is required';
    }
    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!form.password) {
      errs.password = 'Password is required';
    } else if (form.password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate API authentication call
    setTimeout(() => {
      setLoading(false);
      const authData = {
        email: form.email,
        name: isSignUp ? form.name : form.email.split('@')[0],
        token: 'mock-jwt-token',
      };
      localStorage.setItem('auth', JSON.stringify(authData));

      // If they already completed candidate setup, take them to landing. Otherwise, to setup.
      const candidate = localStorage.getItem('candidate');
      if (candidate) {
        navigate('/');
      } else {
        navigate('/setup');
      }
    }, 800);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />

      {/* Main card matching layout pattern */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-2xl backdrop-blur-xl md:p-10"
      >
        {/* Logo / Branding */}
        <div className="mb-8 flex items-center justify-center gap-2">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)' }}
          >
            <span className="text-xl">⚡</span>
          </div>
          <span
            className="text-2xl font-bold tracking-tight text-white"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Hiera
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={isSignUp ? 'signup' : 'signin'}
            initial={{ opacity: 0, x: isSignUp ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isSignUp ? -20 : 20 }}
            transition={{ duration: 0.2 }}
          >
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              {isSignUp
                ? 'Sign up to get started with your collaborative workspace'
                : 'Sign in to access your collaborative workspace'}
            </p>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
              {isSignUp && (
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Enter your full name"
                    className={`w-full rounded-2xl border bg-white/5 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 ${
                      errors.name ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                  {errors.name && (
                    <span className="text-xs text-red-400">{errors.name}</span>
                  )}
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="Enter your email"
                  className={`w-full rounded-2xl border bg-white/5 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 ${
                    errors.email ? 'border-red-500/50' : 'border-white/10'
                  }`}
                />
                {errors.email && (
                  <span className="text-xs text-red-400">{errors.email}</span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Password
                </label>
                <input
                  type="password"
                  value={form.password}
                  onChange={handleChange('password')}
                  placeholder="Enter your password"
                  className={`w-full rounded-2xl border bg-white/5 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 ${
                    errors.password ? 'border-red-500/50' : 'border-white/10'
                  }`}
                />
                {errors.password && (
                  <span className="text-xs text-red-400">{errors.password}</span>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 flex w-full items-center justify-center rounded-2xl py-4 text-base font-bold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}
              >
                {loading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : isSignUp ? (
                  'Sign Up'
                ) : (
                  'Sign In'
                )}
              </button>
            </form>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 text-center text-sm text-slate-400">
          {isSignUp ? (
            <>
              Already have an account?{' '}
              <button
                onClick={() => {
                  setIsSignUp(false);
                  setErrors({});
                }}
                className="font-semibold text-blue-400 hover:text-blue-300 hover:underline"
              >
                Sign in
              </button>
            </>
          ) : (
            <>
              Don't have an account?{' '}
              <button
                onClick={() => {
                  setIsSignUp(true);
                  setErrors({});
                }}
                className="font-semibold text-blue-400 hover:text-blue-300 hover:underline"
              >
                Sign up
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
