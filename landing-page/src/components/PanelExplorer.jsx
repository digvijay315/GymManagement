import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  ShieldCheck,
  UserCheck,
  Dumbbell,
  Smartphone,
  CheckCircle2,
  ArrowUpRight,
  RotateCw,
} from 'lucide-react';
import { FIVE_PANELS } from '../data/gymProData';

const PANEL_ICONS = {
  owner: LayoutDashboard,
  superadmin: ShieldCheck,
  staff: UserCheck,
  trainer: Dumbbell,
  member: Smartphone,
};

function PanelFaceContent({ panel, compact, onOpenModal }) {
  const Icon = PANEL_ICONS[panel.id] || LayoutDashboard;

  return (
    <div className="grid gap-8 rounded-2xl bg-white p-1 lg:grid-cols-12 lg:items-start">
      {/* Left: Role summary & KPI cards */}
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
            <Icon className="h-3.5 w-3.5" />
            {panel.platform}
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
            <RotateCw className="h-3 w-3" />
            Click tabs to flip
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {panel.name}
        </h3>
        <p className="mt-1 text-xs font-semibold tracking-wide text-slate-400 uppercase">
          Built for: {panel.audience}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {panel.tagline}
        </p>

        {/* Live Simulated KPI Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          {panel.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-slate-100 bg-slate-50/90 p-3.5"
            >
              <p className="text-[11px] font-medium text-slate-500">
                {kpi.label}
              </p>
              <p className="mt-1 font-mono text-lg font-bold text-slate-900">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {onOpenModal && (
          <button
            type="button"
            onClick={() => onOpenModal('demo')}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
          >
            Preview {panel.name.split(' ')[0]} Demo
            <ArrowUpRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Right: Menu & Capabilities Checklist */}
      <div className="rounded-2xl border border-slate-200/80 bg-[#FAFAFC] p-5 sm:p-6 lg:col-span-7">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
          <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            Included Left-Menu & Workflows
          </span>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
            {panel.menus.length} Modules
          </span>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {(compact ? panel.menus.slice(0, 8) : panel.menus).map((menuItem) => (
            <div
              key={menuItem}
              className="flex items-start gap-2.5 rounded-xl border border-slate-200/60 bg-white p-3 shadow-2xs"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
              <span className="text-xs font-medium leading-snug text-slate-700">
                {menuItem}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PanelExplorer({ compact = false, onOpenModal }) {
  const [activeId, setActiveId] = useState(FIVE_PANELS[0].id);
  const [flipStep, setFlipStep] = useState(0);
  const [evenPanel, setEvenPanel] = useState(FIVE_PANELS[0]);
  const [oddPanel, setOddPanel] = useState(FIVE_PANELS[1]);

  const handleSelectPanel = (panel) => {
    if (panel.id === activeId) return;
    const nextStep = flipStep + 1;
    if (nextStep % 2 === 1) {
      setOddPanel(panel);
    } else {
      setEvenPanel(panel);
    }
    setActiveId(panel.id);
    setFlipStep(nextStep);
  };

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-slate-200/50 sm:p-6 lg:p-8">
      {/* 5 Panel Switcher Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-5">
        {FIVE_PANELS.map((panel) => {
          const Icon = PANEL_ICONS[panel.id] || LayoutDashboard;
          const isSelected = panel.id === activeId;
          return (
            <button
              key={panel.id}
              type="button"
              onClick={() => handleSelectPanel(panel)}
              className={`relative inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                isSelected
                  ? 'text-white'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="panel-explorer-pill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-2xl bg-slate-900 shadow-md"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{panel.name}</span>
            </button>
          );
        })}
      </div>

      {/* 3D Flip Container triggered on every tab click */}
      <div className="perspective-1200 mt-6 overflow-hidden">
        <motion.div
          animate={{ rotateY: flipStep * 180 }}
          transition={{ duration: 0.7, type: 'spring', stiffness: 135, damping: 18 }}
          className="preserve-3d grid"
        >
          {/* Front Face (even flips: 0deg, 360deg, ...) */}
          <div
            className={`backface-hidden col-start-1 row-start-1 ${
              flipStep % 2 === 1 ? 'pointer-events-none' : ''
            }`}
          >
            <PanelFaceContent
              panel={evenPanel}
              compact={compact}
              onOpenModal={onOpenModal}
            />
          </div>

          {/* Back Face (odd flips: 180deg, 540deg, ...) */}
          <div
            className={`backface-hidden rotate-y-180 col-start-1 row-start-1 ${
              flipStep % 2 === 0 ? 'pointer-events-none' : ''
            }`}
          >
            <PanelFaceContent
              panel={oddPanel}
              compact={compact}
              onOpenModal={onOpenModal}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
