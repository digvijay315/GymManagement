import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Sparkles,
  CheckCircle2,
  MessageSquareText,
  TrendingUp,
  QrCode,
  Quote,
} from 'lucide-react';
import CurtainImage from '../components/CurtainImage';
import FlipCard from '../components/FlipCard';
import PanelExplorer from '../components/PanelExplorer';
import { PageShell, Reveal, SectionHeading } from '../components/MotionPrimitives';
import {
  GYM_IMAGES,
  HERO_STATS,
  FLIP_SHOWCASE_CARDS,
  AUTOMATION_TRIGGERS,
  TESTIMONIALS,
} from '../data/gymProData';

export default function HomePage({ onOpenModal }) {
  const navigate = useNavigate();

  return (
    <PageShell>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-grid-light pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Soft warm ambient light blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="pointer-events-none absolute top-20 right-0 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-orange-600 shadow-xs"
              >
                <Sparkles className="h-3.5 w-3.5" />
                5-in-1 Multi-Tenant SaaS for Modern Gyms
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                Run Your Entire Gym Empire on{' '}
                <span className="bg-gradient-to-r from-orange-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
                  Autopilot
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
              >
                GymPro unites your <strong>Owner Dashboard</strong>,{' '}
                <strong>Receptionist Desk</strong>, <strong>Trainer PT App</strong>,{' '}
                <strong>Member Mobile App</strong>, and{' '}
                <strong>Super Admin SaaS Tower</strong> — complete with QR/Biometric
                check-ins, GST invoices, Razorpay links, and WhatsApp automations.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenModal('trial')}
                  className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  Start 14-Day Free Trial
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenModal('demo')}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <Play className="h-4 w-4 fill-orange-500 text-orange-500" />
                  Book Live 5-Panel Demo
                </button>
              </motion.div>

              {/* Trust Bullets */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Excel Member Import in 2 Mins
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Hindi & English Toggle
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Razorpay + UPI Auto Receipts
                </span>
              </motion.div>
            </div>

            {/* Hero Visual with Curtain Reveal Animation + Floating SaaS Cards */}
            <div className="relative lg:col-span-6">
              <div className="relative rounded-[2rem] border border-slate-200/90 bg-white p-2.5 shadow-2xl shadow-slate-300/45">
                <CurtainImage
                  src={GYM_IMAGES.hero}
                  alt="Modern sunlit fitness studio managed with GymPro tablet analytics"
                  curtainColor="#FF4D2E"
                  direction="right"
                  immediate
                  className="aspect-[16/11] rounded-[1.5rem]"
                />

                {/* Floating Live Collection Pill */}
                <motion.div
                  initial={{ opacity: 0, x: -20, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.75, duration: 0.5 }}
                  className="absolute -bottom-5 left-4 z-30 flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md sm:-left-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-500">
                      Today’s Collection
                    </p>
                    <p className="font-mono text-base font-bold text-slate-900">
                      ₹48,500{' '}
                      <span className="text-xs font-semibold text-emerald-600">
                        +28%
                      </span>
                    </p>
                  </div>
                </motion.div>

                {/* Floating QR Check-in Pill */}
                <motion.div
                  initial={{ opacity: 0, x: 20, y: -10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                  className="absolute -top-4 right-4 z-30 hidden items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md sm:flex"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                    <QrCode className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase">
                      Live Floor
                    </p>
                    <p className="text-xs font-bold text-slate-900">
                      64 Members Checked In
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Stats Ribbon */}
          <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:grid-cols-4 sm:p-8">
            {HERO_STATS.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.06}
                className="border-slate-100 sm:border-r sm:pr-4 sm:last:border-r-0"
              >
                <p className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-700 sm:text-sm">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">{stat.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 3D FLIP + CURTAIN REVEAL SHOWCASE */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Interactive Experience"
            title="Every Corner of Your Fitness Club,"
            highlight="Digitized"
            subtitle="Hover or tap any gym card below to flip and inspect the exact GymPro modules powering reception, trainers, group classes, and store POS."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FLIP_SHOWCASE_CARDS.map((card, index) => (
              <FlipCard
                key={card.id}
                card={card}
                index={index}
                onAction={() => navigate('/features')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. FIVE-PANEL ECOSYSTEM EXPLORER */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="5 Dedicated Panels + Public Page"
            title="One Unified SaaS, Tailored for"
            highlight="Every Role"
            subtitle="From Super Admin tenant billing to Receptionist check-ins and Member QR apps — switch panels below to explore what each user sees."
          />

          <div className="mt-12">
            <PanelExplorer compact onOpenModal={onOpenModal} />
          </div>
        </div>
      </section>

      {/* 4. WHATSAPP & SMS AUTOMATION TRIGGERS */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Zero-Effort Retention"
                title="Smart WhatsApp & SMS Triggers That"
                highlight="Never Forget"
                subtitle="Automatically greet new joiners with QR passes, recover expiring plans with Razorpay links, and nudge members who haven’t visited in 7 days."
              />

              <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-lg">
                <CurtainImage
                  src={GYM_IMAGES.strengthZone}
                  alt="Modern gym floor powered by GymPro retention automations"
                  curtainColor="#10B981"
                  direction="left"
                  className="aspect-[4/3] rounded-2xl"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {AUTOMATION_TRIGGERS.map((item, idx) => (
                <Reveal
                  key={item.trigger}
                  delay={idx * 0.06}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${item.color}`}
                    >
                      <MessageSquareText className="h-3 w-3" />
                      {item.timing}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">
                      {item.channel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                    {item.trigger}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.message}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="border-t border-slate-200/80 bg-slate-50/60 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Loved by Gym Owners"
            title="Built for High-Growth Fitness"
            highlight="Founders"
            subtitle="See how single studios and multi-city gym chains scale revenue and cut manual desk work with GymPro."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal
                key={t.author}
                delay={i * 0.08}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-orange-400" />
                    <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-700">
                      {t.stat}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-display text-sm font-bold text-slate-900">
                    {t.author}
                  </p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA BANNER */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-slate-900 px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-orange-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />

            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-orange-300">
              <Sparkles className="h-3.5 w-3.5" />
              Ready in Under 10 Minutes
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl">
              Upgrade Your Gym to a Modern 5-Panel SaaS System Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              Launch with your gym’s own Public Page, instant QR check-in, and
              automated WhatsApp renewals.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenModal('trial')}
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-500"
              >
                Start Free 14-Day Trial
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/pricing')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View SaaS Pricing
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
