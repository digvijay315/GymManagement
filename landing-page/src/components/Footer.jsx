import { Link } from 'react-router-dom';
import { Dumbbell, MessageSquare, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { NAV_MENUS } from '../data/gymProData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenModal }) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-600 text-white shadow-sm">
                <Dumbbell className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-extrabold text-slate-900">
                Gym<span className="text-orange-600">Pro</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Complete multi-tenant SaaS platform built for modern gyms, fitness
              studios, and franchise chains — uniting Owner, Staff, Trainer, Member
              App, and Super Admin panels.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              GST Billing • Razorpay • WhatsApp Ready
            </div>
          </div>

          {/* 6 Menus Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-slate-900 uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_MENUS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm font-medium text-slate-600 transition hover:text-orange-600"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 5 Panels */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-slate-900 uppercase">
              5 Core Panels
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-600">
              <li>
                <Link to="/panels" className="transition hover:text-orange-600">
                  Super Admin Control Tower
                </Link>
              </li>
              <li>
                <Link to="/panels" className="transition hover:text-orange-600">
                  Gym Owner / Admin Panel
                </Link>
              </li>
              <li>
                <Link to="/panels" className="transition hover:text-orange-600">
                  Staff Front Desk Panel
                </Link>
              </li>
              <li>
                <Link to="/panels" className="transition hover:text-orange-600">
                  Trainer PT & Diet Panel
                </Link>
              </li>
              <li>
                <Link to="/panels" className="transition hover:text-orange-600">
                  Member App (iOS & Android)
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Demo Box */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
              <MessageSquare className="h-4 w-4" />
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-slate-900">
              Launch Your Gym on GymPro
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Get a guided 15-minute walkthrough of all 5 panels and migrate your
              existing Excel member data free.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('demo')}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-orange-600"
            >
              Book Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {CURRENT_YEAR} GymPro SaaS Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/resources" className="hover:text-slate-900">
              Implementation Roadmap
            </Link>
            <Link to="/contact" className="hover:text-slate-900">
              Terms & Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
