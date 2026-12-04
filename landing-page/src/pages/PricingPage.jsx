import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, PlusCircle, ArrowRight } from 'lucide-react';
import { PageShell, Reveal, SectionHeading } from '../components/MotionPrimitives';
import { PRICING_PLANS, PRICING_ADDONS } from '../data/gymProData';

export default function PricingPage({ onOpenModal }) {
  const [annual, setAnnual] = useState(true);

  return (
    <PageShell>
      {/* Header & Billing Toggle */}
      <section className="bg-grid-light border-b border-slate-200/80 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Transparent SaaS Pricing"
            title="Plans Built for Every"
            highlight="Stage of Growth"
            subtitle="Start with a 14-day free trial. Upgrade seamlessly as you add more members, trainers, biometric devices, and branches."
          />

          {/* Monthly / Yearly Toggle */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`relative rounded-xl px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                  !annual ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {!annual && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-xl bg-slate-900"
                  />
                )}
                <span className="relative z-10">Monthly Billing</span>
              </button>

              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                  annual ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {annual && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-xl bg-slate-900"
                  />
                )}
                <span className="relative z-10">Yearly Billing</span>
                <span className="relative z-10 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pricing Tiers */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRICING_PLANS.map((plan, idx) => {
              const displayPrice =
                plan.monthlyPrice === null
                  ? plan.customPriceLabel
                  : annual
                  ? `₹${plan.yearlyPrice.toLocaleString('en-IN')}`
                  : `₹${plan.monthlyPrice.toLocaleString('en-IN')}`;

              return (
                <Reveal
                  key={plan.id}
                  delay={idx * 0.07}
                  className={`relative flex flex-col justify-between rounded-3xl border p-6 transition hover:-translate-y-1 ${
                    plan.highlighted
                      ? 'border-orange-500 bg-white shadow-2xl shadow-orange-500/15 ring-2 ring-orange-500/20'
                      : 'border-slate-200 bg-white shadow-sm'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-600 to-rose-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      {plan.badge}
                    </span>
                  )}

                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {plan.name}
                    </h3>
                    <p className="mt-1.5 min-h-[40px] text-xs leading-relaxed text-slate-500">
                      {plan.tagline}
                    </p>

                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span className="font-display text-4xl font-extrabold text-slate-900">
                        {displayPrice}
                      </span>
                      {plan.monthlyPrice !== null && (
                        <span className="text-xs font-medium text-slate-500">
                          / month
                        </span>
                      )}
                    </div>

                    <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-[11px] font-semibold text-slate-700">
                      {plan.limits}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal(plan.id === 'enterprise' ? 'demo' : 'trial')
                    }
                    className={`mt-7 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      plan.highlighted
                        ? 'bg-orange-600 text-white shadow-md shadow-orange-500/20 hover:bg-orange-700'
                        : 'bg-slate-900 text-white hover:bg-orange-600'
                    }`}
                  >
                    {plan.id === 'enterprise'
                      ? 'Contact Sales'
                      : 'Start 14-Day Trial'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Add-ons Section */}
          <div className="mt-20">
            <SectionHeading
              eyebrow="Flexible Add-Ons"
              title="Scale Only What You"
              highlight="Need"
              subtitle="Add extra branches, WhatsApp message packs, or biometric turnstile bridges anytime from your Gym Owner Settings."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PRICING_ADDONS.map((addon, idx) => (
                <Reveal
                  key={addon.title}
                  delay={idx * 0.06}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                      <PlusCircle className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-sm font-bold text-slate-900">
                      {addon.price}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {addon.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {addon.desc}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
