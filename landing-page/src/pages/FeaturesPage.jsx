import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  BarChart3,
  FileSpreadsheet,
  Lock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import CurtainImage from '../components/CurtainImage';
import FlipCard from '../components/FlipCard';
import { PageShell, Reveal, SectionHeading } from '../components/MotionPrimitives';
import {
  GYM_IMAGES,
  OWNER_FEATURE_GROUPS,
  FLIP_SHOWCASE_CARDS,
} from '../data/gymProData';

const REPORTS_LIST = [
  'Daily Collection (Mode-wise)',
  'Monthly & Plan-wise Revenue',
  'New Joinings, Renewals & Churn',
  'Pending Dues Aging',
  'Attendance & Peak Hours Heatmap',
  'Absent / Inactive Members (7/15/30d)',
  'Lead Source & Conversion Funnel',
  'Trainer Performance & Commission',
  'Class Occupancy & Waitlist',
  'Supplement Store Sales & Stock',
  'Expenses & Profit / Loss',
  'Retention & Lifetime Value',
  'Multi-Branch Comparison',
  'Discount & Refund GST Audit',
];

export default function FeaturesPage({ onOpenModal }) {
  const [activeGroupId, setActiveGroupId] = useState(OWNER_FEATURE_GROUPS[0].id);
  const activeGroup =
    OWNER_FEATURE_GROUPS.find((g) => g.id === activeGroupId) ||
    OWNER_FEATURE_GROUPS[0];

  return (
    <PageShell>
      {/* Header */}
      <section className="bg-grid-light border-b border-slate-200/80 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="16 Owner Modules + Automations"
            title="Everything Needed to Run & Scale"
            highlight="Modern Fitness Clubs"
            subtitle="Explore every form, billing workflow, biometric sync, CRM pipeline, and financial report engineered inside GymPro."
          />
        </div>
      </section>

      {/* Interactive Feature Tabs + Curtain Photo */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap gap-2">
                {OWNER_FEATURE_GROUPS.map((group) => {
                  const selected = group.id === activeGroupId;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveGroupId(group.id)}
                      className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                        selected
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {group.title}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGroup.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                >
                  <span className="text-xs font-semibold tracking-wider text-orange-600 uppercase">
                    {activeGroup.subtitle}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                    {activeGroup.title}
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {activeGroup.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-3 shadow-xl">
                <CurtainImage
                  src={GYM_IMAGES.checkinQr}
                  alt="Gym front desk QR check-in and member management"
                  curtainColor="#FF4D2E"
                  direction="up"
                  className="aspect-[4/3] rounded-[1.4rem]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Flip Module Gallery */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Hover or Tap Cards"
            title="Deep-Dive Module"
            highlight="Flip Cards"
            subtitle="Flip any gym facility card to inspect the behind-the-scenes SaaS specs."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FLIP_SHOWCASE_CARDS.map((card, index) => (
              <FlipCard
                key={card.id}
                card={card}
                index={index}
                onAction={() => onOpenModal('demo')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 14+ Reports & Security */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                <BarChart3 className="h-3.5 w-3.5" />
                14+ Exportable Reports
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-900">
                Data-Backed Decisions Across Every Branch
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Filter any report by date range, branch, membership plan, or
                trainer. Schedule automated Excel & PDF summaries straight to
                your inbox.
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                  <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
                  1-Click Excel & Branded PDF Exports
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                  <Lock className="h-5 w-5 text-orange-600" />
                  Role-Gated Financial Visibility & Audit Logs
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal('trial')}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Try Reports Live
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
              {REPORTS_LIST.map((report, i) => (
                <Reveal
                  key={report}
                  delay={i * 0.025}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-orange-500" />
                  <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                    {report}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
