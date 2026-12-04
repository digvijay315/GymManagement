import { Globe, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import CurtainImage from '../components/CurtainImage';
import FlipCard from '../components/FlipCard';
import PanelExplorer from '../components/PanelExplorer';
import { PageShell, Reveal, SectionHeading } from '../components/MotionPrimitives';
import {
  GYM_IMAGES,
  PERMISSIONS_MATRIX,
  FLIP_SHOWCASE_CARDS,
} from '../data/gymProData';

const PUBLIC_PAGE_FEATURES = [
  'Branded Gym About, Facility Gallery & Trainers',
  'Live Plans, Pricing & Online Join + Pay (Razorpay/UPI)',
  'Interactive Weekly Class Timetable (Yoga, Zumba, HIIT)',
  'Free Trial Pass & Enquiry Form Directly Into CRM',
  'Google Map Location & 1-Tap WhatsApp Chat Button',
];

export default function PanelsPage({ onOpenModal }) {
  return (
    <PageShell>
      {/* Header */}
      <section className="bg-grid-light border-b border-slate-200/80 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="5 Role-Based Panels"
            title="Dedicated Apps for Owner, Staff,"
            highlight="Trainers & Members"
            subtitle="Click any panel tab below to flip in 3D and explore its live metrics, workflows, and built-in role permissions."
          />
        </div>
      </section>

      {/* Full Interactive 3D Flip Panel Explorer */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PanelExplorer onOpenModal={onOpenModal} />
        </div>
      </section>

      {/* Visual Role Flip Cards on /panels */}
      <section className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visual Panel Experience"
            title="See Each Panel in"
            highlight="Action"
            subtitle="Hover or click any gym panel card to flip 180° and preview its real-world gym floor workflows."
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

      {/* Extra: Gym Public Microsite Showcase */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-3 shadow-xl">
                <CurtainImage
                  src={GYM_IMAGES.trainerPt}
                  alt="Gym public page and personal trainer showcase"
                  curtainColor="#4F46E5"
                  direction="right"
                  className="aspect-[4/3] rounded-[1.4rem]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Globe className="h-3.5 w-3.5" />
                Included Free With Every Tenant
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Each Gym Gets Its Own{' '}
                <span className="text-orange-600">Public Website</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Every gym onboarded on GymPro automatically receives a shareable
                public page for Instagram bio links and Google Maps — turning
                visitors directly into CRM leads or paid members.
              </p>

              <ul className="mt-6 space-y-3">
                {PUBLIC_PAGE_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onOpenModal('demo')}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                See Live Gym Public Page
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Roles & Permissions Matrix */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Granular Security"
            title="Roles & Permissions"
            highlight="Matrix"
            subtitle="Prevent unauthorized discounts, hide owner revenue totals from front desk staff, and create custom roles across all modules."
          />

          <Reveal className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                  <tr>
                    <th className="px-6 py-4">Module</th>
                    <th className="px-4 py-4">Owner</th>
                    <th className="px-4 py-4">Manager</th>
                    <th className="px-4 py-4">Reception</th>
                    <th className="px-4 py-4">Trainer</th>
                    <th className="px-4 py-4">Accountant</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PERMISSIONS_MATRIX.map((row) => (
                    <tr
                      key={row.module}
                      className="transition hover:bg-orange-50/30"
                    >
                      <td className="px-6 py-3.5 font-semibold text-slate-900">
                        {row.module}
                      </td>
                      {[
                        row.owner,
                        row.manager,
                        row.reception,
                        row.trainer,
                        row.accountant,
                      ].map((perm, idx) => (
                        <td key={idx} className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              perm === 'No'
                                ? 'bg-slate-100 text-slate-400'
                                : perm === 'Full' || perm === 'Yes'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-orange-50 text-orange-700'
                            }`}
                          >
                            {perm}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center gap-2 border-t border-slate-100 bg-slate-50/60 px-6 py-3.5 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Custom roles can also be configured per menu for View, Add, Edit,
              Delete, and Export actions.
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
