import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, Shield, ArrowRight } from 'lucide-react';

export default function DemoModal({ mode, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    gymName: '',
    phone: '',
    email: '',
    branches: '1 Branch',
    panelRole: 'Gym Owner',
  });

  if (!mode) return null;

  const isLogin = mode === 'login';
  const title = isLogin
    ? 'Sign in to GymPro Workspace'
    : mode === 'demo'
    ? 'Book a Live 5-Panel Demo'
    : 'Start Your 14-Day Free Trial';

  const subtitle = isLogin
    ? 'Select your role panel and sign in with OTP or workspace email.'
    : 'Zero credit card required. Full Owner, Staff, Trainer & Member App access.';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 bg-slate-950/45 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="absolute top-5 right-5 rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>

          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                {isLogin ? 'OTP Sent!' : 'You’re All Set!'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {isLogin
                  ? `A 6-digit verification code has been dispatched for ${form.panelRole} access.`
                  : `Thank you ${form.name || 'partner'}! Our onboarding team will reach out on WhatsApp (${form.phone || 'your number'}) within 15 minutes.`}
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Back to GymPro
              </button>
            </div>
          ) : (
            <>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
                {isLogin ? <Shield className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                {isLogin ? 'Multi-Panel Access' : 'GymPro Cloud SaaS'}
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">
                {title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                {isLogin ? (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Select Panel
                      </label>
                      <select
                        value={form.panelRole}
                        onChange={(e) => setForm({ ...form, panelRole: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                      >
                        <option>Gym Owner / Admin</option>
                        <option>Staff / Front Desk</option>
                        <option>Trainer Panel</option>
                        <option>Super Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Registered Mobile or Email
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="+91 98765 43210 or owner@gym.in"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-700">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Aarav Sharma"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-700">
                          WhatsApp Number
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98XXX XXXXX"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Gym / Studio Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="IronPulse Fitness Club"
                        value={form.gymName}
                        onChange={(e) => setForm({ ...form, gymName: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Branches Count
                      </label>
                      <select
                        value={form.branches}
                        onChange={(e) => setForm({ ...form, branches: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                      >
                        <option>1 Branch (Single Studio)</option>
                        <option>2–5 Branches</option>
                        <option>6+ Branches / Franchise</option>
                      </select>
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:brightness-105"
                >
                  {isLogin ? 'Send Login OTP' : 'Get Instant Access'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
