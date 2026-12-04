import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  Send,
} from 'lucide-react';
import CurtainImage from '../components/CurtainImage';
import { PageShell, Reveal, SectionHeading } from '../components/MotionPrimitives';
import { GYM_IMAGES } from '../data/gymProData';

const LAUNCH_CHECKLIST = [
  'White-label Brand Name, Logo & Custom Domain Setup',
  'Membership Plans, Freeze Rules & GST Invoice Prefix',
  'WhatsApp Business & DLT SMS Template Activation',
  'Razorpay / UPI Payment Gateway & Biometric Sync',
  'Bulk Excel Import of Active & Expired Members',
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    gymName: '',
    city: '',
    goal: 'Demo + 14-Day Free Trial',
    membersCount: '100 - 500 Members',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageShell>
      {/* Header */}
      <section className="bg-grid-light border-b border-slate-200/80 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Talk to Our Onboarding Team"
            title="Book a Personalized"
            highlight="GymPro Walkthrough"
            subtitle="Ready to onboard 1 studio or 20 franchise branches? Share your details and get a live walkthrough plus free data migration."
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info & Checklist */}
            <div className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-lg">
                <CurtainImage
                  src={GYM_IMAGES.groupClass}
                  alt="Vibrant fitness studio team supported by GymPro"
                  curtainColor="#FF4D2E"
                  direction="left"
                  className="aspect-[16/10] rounded-2xl"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <MessageCircle className="h-5 w-5 text-emerald-600" />
                  <p className="mt-2 text-xs font-semibold text-slate-400 uppercase">
                    WhatsApp Support
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-slate-900">
                    +91 98100 45600
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <Mail className="h-5 w-5 text-orange-600" />
                  <p className="mt-2 text-xs font-semibold text-slate-400 uppercase">
                    Sales & Partnerships
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-slate-900">
                    hello@gymprosaas.in
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Included in Your Launch Checklist
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {LAUNCH_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-4 border-t border-slate-200 pt-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" /> Mon–Sat, 9 AM–8 PM
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> Gurugram • Bengaluru
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Lead Form */}
            <Reveal className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                    Demo Request Confirmed!
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thanks {form.name}! We’ve logged your request for{' '}
                    <strong>{form.gymName || 'your gym'}</strong>. A product
                    specialist will message you on WhatsApp ({form.phone}) shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Request Demo or Partner Onboarding
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Fill out the form below — we’ll configure a sandbox workspace
                    tailored to your gym’s branches and plans.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Rohan Malhotra"
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Gym / Studio Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="IronPulse Fitness"
                          value={form.gymName}
                          onChange={(e) =>
                            setForm({ ...form, gymName: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          City
                        </label>
                        <input
                          type="text"
                          placeholder="Delhi / Pune / Bengaluru"
                          value={form.city}
                          onChange={(e) =>
                            setForm({ ...form, city: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          What Are You Looking For?
                        </label>
                        <select
                          value={form.goal}
                          onChange={(e) =>
                            setForm({ ...form, goal: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                        >
                          <option>Demo + 14-Day Free Trial</option>
                          <option>Multi-Branch Enterprise Setup</option>
                          <option>White-Label / Reseller Partner</option>
                          <option>Biometric & WhatsApp Integration</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Active Member Base
                        </label>
                        <select
                          value={form.membersCount}
                          onChange={(e) =>
                            setForm({ ...form, membersCount: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                        >
                          <option>Under 100 Members (New Gym)</option>
                          <option>100 - 500 Members</option>
                          <option>500 - 1,500 Members</option>
                          <option>1,500+ Members / Chain</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Notes or Preferred Demo Time
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us if you need Excel migration, eSSL biometric sync, or custom branding..."
                        value={form.notes}
                        onChange={(e) =>
                          setForm({ ...form, notes: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-rose-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-105"
                    >
                      <Send className="h-4 w-4" />
                      Schedule My Demo
                    </button>
                  </form>
                </>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
