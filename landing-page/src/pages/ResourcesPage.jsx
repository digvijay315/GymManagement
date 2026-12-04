import { useState } from 'react';
import { BookOpen, Clock, Search, Rocket, ArrowUpRight } from 'lucide-react';
import CurtainImage from '../components/CurtainImage';
import { PageShell, Reveal, SectionHeading } from '../components/MotionPrimitives';
import {
  BLOG_GUIDES,
  BUILD_ROADMAP,
  AUTOMATION_TRIGGERS,
} from '../data/gymProData';

export default function ResourcesPage({ onOpenModal }) {
  const [query, setQuery] = useState('');

  const filteredTriggers = AUTOMATION_TRIGGERS.filter(
    (item) =>
      item.trigger.toLowerCase().includes(query.toLowerCase()) ||
      item.message.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PageShell>
      {/* Header */}
      <section className="bg-grid-light border-b border-slate-200/80 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Resources & SaaS Playbooks"
            title="Guides to Grow Retention &"
            highlight="Launch Fast"
            subtitle="Practical gym growth playbooks, WhatsApp trigger templates, and the complete sprint-by-sprint SaaS rollout roadmap."
          />
        </div>
      </section>

      {/* Blog / Playbooks with Curtain Reveal Images */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {BLOG_GUIDES.map((post, idx) => (
              <Reveal
                key={post.title}
                delay={idx * 0.08}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <CurtainImage
                  src={post.image}
                  alt={post.title}
                  curtainColor={idx === 1 ? '#4F46E5' : '#FF4D2E'}
                  direction={idx % 2 === 0 ? 'right' : 'left'}
                  className="aspect-[16/10]"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                      <span className="inline-flex items-center gap-1.5 text-orange-600">
                        <BookOpen className="h-3.5 w-3.5" />
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenModal('demo')}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 transition hover:text-orange-600"
                  >
                    Read Playbook Walkthrough
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable Automation Triggers Reference */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Automation Directory"
            title="WhatsApp & Push"
            highlight="Trigger Library"
            subtitle="Search built-in DLT & WhatsApp notification workflows ready out of the box."
          />

          <div className="mx-auto mt-8 max-w-md">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search triggers (e.g. expiry, absent, birthday)..."
                className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-11 text-sm text-slate-900 shadow-xs focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {filteredTriggers.map((item) => (
              <div
                key={item.trigger}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${item.color}`}
                  >
                    {item.timing}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {item.channel}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-base font-bold text-slate-900">
                  {item.trigger}
                </h4>
                <p className="mt-1 text-xs text-slate-600">{item.message}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Sprint Roadmap */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="SaaS Architecture Roadmap"
            title="Phased Rollout From Foundation to"
            highlight="AI Scale"
            subtitle="Structured sprint build order engineered for multi-tenant reliability and rapid pilot gym onboarding."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BUILD_ROADMAP.map((stage, idx) => (
              <Reveal
                key={stage.phase}
                delay={idx * 0.08}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-bold text-orange-600">
                  <Rocket className="h-3.5 w-3.5" />
                  {stage.phase}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {stage.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
