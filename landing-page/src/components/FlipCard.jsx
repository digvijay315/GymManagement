import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, CheckCircle2, ArrowUpRight } from 'lucide-react';
import CurtainImage from './CurtainImage';

/**
 * Interactive 3D Flip Card combining a curtain-revealed gym image on the front
 * with SaaS module details and metrics on the back face.
 */
export default function FlipCard({ card, index = 0, onAction }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="perspective-1200 h-[420px] w-full cursor-pointer select-none"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped((prev) => !prev)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsFlipped((prev) => !prev);
        }
      }}
      aria-label={`${card.title} — flip card for details`}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 170, damping: 22 }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front Face: Curtain-revealed Gym Photography */}
        <div className="backface-hidden absolute inset-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-200/60">
          <CurtainImage
            src={card.image}
            alt={card.title}
            curtainColor={card.curtainColor}
            direction={index % 2 === 0 ? 'right' : 'left'}
            delay={index * 0.08}
            className="h-full w-full"
          >
            {/* Subtle bottom readability scrim */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent" />

            {/* Top pills */}
            <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between gap-2">
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur-md">
                {card.badge}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <RotateCw className="h-3 w-3" />
                Flip
              </span>
            </div>

            {/* Bottom title */}
            <div className="absolute right-5 bottom-5 left-5 z-10 text-white">
              <p className="text-xs font-medium tracking-wide text-orange-300 uppercase">
                {card.subtitle}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold leading-snug">
                {card.title}
              </h3>
            </div>
          </CurtainImage>
        </div>

        {/* Back Face: SaaS Feature Details */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/80">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex rounded-full bg-gradient-to-r ${card.accent} px-3 py-1 text-xs font-semibold text-white`}
              >
                {card.badge}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                <RotateCw className="h-3.5 w-3.5" />
                Front
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
              {card.backTitle}
            </h3>

            {/* Mini metrics */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {card.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2.5"
                >
                  <p className="text-[11px] font-medium text-slate-500">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-4 space-y-2.5">
              {card.backPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onAction) onAction(card);
            }}
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-orange-600"
          >
            Explore Module
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
