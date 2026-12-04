import heroGymImg from '../assets/images/hero-gym.jpg';
import checkinQrImg from '../assets/images/checkin-qr.jpg';
import trainerPtImg from '../assets/images/trainer-pt.jpg';
import groupClassImg from '../assets/images/group-class.jpg';
import strengthZoneImg from '../assets/images/strength-zone.jpg';

export const GYM_IMAGES = {
  hero: heroGymImg,
  checkinQr: checkinQrImg,
  trainerPt: trainerPtImg,
  groupClass: groupClassImg,
  strengthZone: strengthZoneImg,
};

export const NAV_MENUS = [
  { name: 'Home', path: '/' },
  { name: 'Features', path: '/features' },
  { name: 'Panels', path: '/panels' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Resources', path: '/resources' },
  { name: 'Contact', path: '/contact' },
];

export const HERO_STATS = [
  { label: 'Active Gyms Onboarded', value: '1,400+', note: 'Multi-branch ready' },
  { label: 'Daily QR & Biometric Scans', value: '85K+', note: 'Sub-second check-in' },
  { label: 'Faster Renewal Collection', value: '42%', note: 'WhatsApp payment links' },
  { label: 'Dedicated Panels & Apps', value: '5 Apps', note: 'Web + Android + iOS' },
];

export const FLIP_SHOWCASE_CARDS = [
  {
    id: 'checkin',
    badge: 'Attendance & Front Desk',
    title: 'Instant QR & Biometric Check-in',
    subtitle: 'Receptionist & Member App sync',
    image: checkinQrImg,
    accent: 'from-orange-500 to-rose-500',
    curtainColor: '#FF4D2E',
    metrics: [
      { label: 'Check-in Speed', value: '0.4 sec' },
      { label: 'Absent Alerts', value: '7 / 15 / 30d' },
    ],
    backTitle: 'Zero Queue Front Desk',
    backPoints: [
      'Live QR scan, mobile number, or biometric device sync',
      'Real-time "Currently in Gym" live occupancy counter',
      'Auto-flags expired plans & pending dues at reception',
      'Staff attendance & shift tracking built directly in',
    ],
  },
  {
    id: 'trainer',
    badge: 'Trainer Panel',
    title: 'PT Sessions, Workouts & Diet',
    subtitle: 'Dedicated Trainer Web + Mobile App',
    image: trainerPtImg,
    accent: 'from-indigo-500 to-blue-600',
    curtainColor: '#4F46E5',
    metrics: [
      { label: 'Exercise Library', value: 'Videos + Sets' },
      { label: 'Commission Tracking', value: 'Auto Payroll' },
    ],
    backTitle: 'Empower Every Coach',
    backPoints: [
      'Assign Veg / Non-Veg macro diet & workout templates',
      'Track member weight, body fat % & progress photos',
      'Calendar for PT slots with one-tap session completion',
      'Live earnings, PT commission % & monthly payslip view',
    ],
  },
  {
    id: 'classes',
    badge: 'Classes & Member App',
    title: 'Group Classes & Waitlist Booking',
    subtitle: 'Yoga, Zumba, HIIT & Studio Timetable',
    image: groupClassImg,
    accent: 'from-emerald-500 to-teal-600',
    curtainColor: '#10B981',
    metrics: [
      { label: 'Class Capacity', value: 'Auto Waitlist' },
      { label: 'Reminders', value: '1 hr prior' },
    ],
    backTitle: 'Full Studios, Zero Chaos',
    backPoints: [
      'Weekly timetable across rooms, trainers & time slots',
      'Members book, cancel & join waitlists from mobile app',
      '1-hour automated WhatsApp & push class reminders',
      'Published automatically on each gym’s Public Page',
    ],
  },
  {
    id: 'operations',
    badge: 'Owner Command Center',
    title: 'Billing, Store POS & Lockers',
    subtitle: '16 Modules for Complete Gym Control',
    image: strengthZoneImg,
    accent: 'from-amber-500 to-orange-600',
    curtainColor: '#F59E0B',
    metrics: [
      { label: 'GST Invoices', value: 'Razorpay + UPI' },
      { label: 'Reports', value: '14+ Exports' },
    ],
    backTitle: 'Built for Growth & Scale',
    backPoints: [
      'Collect split payments (UPI/Card/Cash) & send receipts',
      'Supplement store POS counter with low-stock alerts',
      'Locker rentals, equipment warranty & maintenance logs',
      'Daily 9 PM Owner summary & P&L across all branches',
    ],
  },
];

export const FIVE_PANELS = [
  {
    id: 'owner',
    name: 'Gym Owner / Admin Panel',
    audience: 'Gym Owners & Branch Managers',
    platform: 'Web + Owner App',
    tagline: '16 integrated modules to run single or multi-branch gyms from one dashboard.',
    kpis: [
      { label: 'Today’s Collection', value: '₹48,500' },
      { label: 'Active Members', value: '842' },
      { label: 'Expiring (7 Days)', value: '19' },
      { label: 'Pending Dues', value: '₹14,200' },
    ],
    menus: [
      'Dashboard & Peak Hours Heatmap',
      'Members (Profiles, Frozen, Family Groups)',
      'Memberships & Freeze / Upgrade Requests',
      'Payments, Installments & Cash Register',
      'QR & Biometric Live Attendance',
      'Leads / Enquiries CRM Pipeline',
      'Classes, PT Sessions & Studio Rooms',
      'Trainers, Shifts, Leave & Payroll',
      'Workout & Diet Templates Library',
      'Supplement Store POS & Stock Alerts',
      'Lockers & Equipment Maintenance Logs',
      'WhatsApp / SMS Marketing Automations',
      'Expenses, Vendors & Profit & Loss',
      '14+ Reports (Excel / PDF / Email)',
      'Multi-Branch Switcher & Member Transfer',
      'Roles, Razorpay, GST & Backup Settings',
    ],
  },
  {
    id: 'superadmin',
    name: 'Super Admin SaaS Panel',
    audience: 'Platform Owner & SaaS Team',
    platform: 'Web Control Tower',
    tagline: 'Manage every gym tenant, MRR/ARR subscriptions, resellers, and white-label settings.',
    kpis: [
      { label: 'Monthly Recurring Rev', value: '₹18.4L' },
      { label: 'Active Gym Tenants', value: '1,420' },
      { label: 'Trial Conversions', value: '38.5%' },
      { label: 'Platform Uptime', value: '99.98%' },
    ],
    menus: [
      'SaaS MRR, ARR, Churn & Today’s Signups',
      'Gyms (Tenants) List, Impersonate & Limits',
      'Starter / Growth / Pro / Enterprise Plans',
      'Razorpay Billing, GST Invoices & Coupons',
      'Leads & Demo Requests Sales CRM',
      'Partners / Resellers & Commission Payouts',
      'Support Tickets & Knowledge Base Manager',
      'Broadcast Announcements & DLT Templates',
      'White-Label Domains & Feature Flags',
      'Audit Logs, Error Logs & API Usage',
    ],
  },
  {
    id: 'staff',
    name: 'Staff Panel (Front Desk)',
    audience: 'Receptionists & Accountants',
    platform: 'Web / Desk Tablet',
    tagline: 'Fast, permission-locked desk workflows with sensitive revenue & salary controls hidden.',
    kpis: [
      { label: 'Today’s Check-ins', value: '214' },
      { label: 'Walk-in Enquiries', value: '11' },
      { label: 'Follow-ups Due', value: '7' },
      { label: 'POS Counter Sales', value: '₹6,400' },
    ],
    menus: [
      'Today’s Tasks & Follow-up Queue',
      'Live QR / ID / Mobile Check-in Screen',
      'Quick Add Member & Walk-in Enquiry',
      'Collect Payment / Renew & WhatsApp Receipt',
      'Search & View Member Directory',
      'Class Bookings & Waitlist Desk',
      'Supplement Store POS Quick Sale',
      'End-of-Day Cash Register Close',
    ],
  },
  {
    id: 'trainer',
    name: 'Trainer Panel',
    audience: 'Personal Trainers & Coaches',
    platform: 'Web + Mobile App',
    tagline: 'Empower coaches to manage PT schedules, craft diet/workout plans, and track commissions.',
    kpis: [
      { label: 'Today’s PT Sessions', value: '8' },
      { label: 'Assigned Members', value: '24' },
      { label: 'Check-ins Reviewed', value: '16' },
      { label: 'Month Commission', value: '₹22,800' },
    ],
    menus: [
      'Dashboard: Today’s Sessions & Follow-ups',
      'My Assigned Members & Progress Profiles',
      'Create & Assign Workout & Diet Plans',
      'PT Schedule Calendar & Mark Done',
      'My Group Classes & Attendance Marking',
      'Measurements, Weight & Progress Photos',
      'My Earnings, Commission & Payslips',
      'Member Chat & Notifications',
    ],
  },
  {
    id: 'member',
    name: 'Member Mobile App',
    audience: 'Gym Members',
    platform: 'Android + iOS + Web',
    tagline: 'Branded self-service app for QR check-in, workout logs, class booking, and online renewals.',
    kpis: [
      { label: 'Active Streak', value: '18 Days' },
      { label: 'Plan Days Left', value: '112 Days' },
      { label: 'Next Class', value: '6:30 PM HIIT' },
      { label: 'Water Goal', value: '2.8 / 3.5 L' },
    ],
    menus: [
      'OTP Login & Branded Gym Membership Card',
      'QR Code Check-in & Attendance Streak',
      'Group Class Timetable & 1-Tap Booking',
      'PT Slot Booking with Assigned Trainer',
      'Today’s Workout with Video & Set/Rep Logs',
      'Daily Meal Plan & Water Intake Tracker',
      'Weight, Measurements & Photo Comparison',
      'Online Dues Payment & Invoice Download',
      'Refer-a-Friend Rewards & Freeze Request',
    ],
  },
];

export const AUTOMATION_TRIGGERS = [
  {
    trigger: 'Member Joins',
    timing: 'Instant',
    channel: 'WhatsApp + Email',
    message: 'Welcome kit + Digital GST receipt + Instant QR check-in pass',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    trigger: 'Plan Expiry Alert',
    timing: '7 / 3 / 1 Day Before',
    channel: 'WhatsApp + Push',
    message: 'Automated renewal reminder with 1-click Razorpay / UPI payment link',
    color: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  {
    trigger: 'Absentee Nudge',
    timing: '7 Days Absent',
    channel: 'WhatsApp + Push',
    message: '"Aap miss kar rahe hain" motivational check-in to prevent churn',
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    trigger: 'Expired Win-Back',
    timing: '1 / 7 / 15 Days After',
    channel: 'WhatsApp + SMS',
    message: 'Targeted win-back discount coupon to bring lapsed members back',
    color: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    trigger: 'Birthday & Milestones',
    timing: '9:00 AM',
    channel: 'WhatsApp',
    message: 'Personalized birthday wish + complimentary PT trial or shake offer',
    color: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    trigger: 'Owner Night Summary',
    timing: 'Daily 9:00 PM',
    channel: 'WhatsApp + App',
    message: 'Total collection, check-ins, new joinings, low SMS credits & alerts',
    color: 'bg-slate-100 text-slate-800 border-slate-300',
  },
];

export const OWNER_FEATURE_GROUPS = [
  {
    id: 'members-crm',
    title: 'Members & Leads CRM',
    subtitle: 'From walk-in enquiry to lifetime retention',
    items: [
      'Complete Member Profile: Photo, ID proof, PAR-Q health form, digital signature & emergency contact',
      'Bulk Excel Import & Member Family / Corporate Groups',
      'Filters for Expiring Soon, Frozen, Inactive & Birthday/Anniversary lists',
      'Visual Leads Pipeline: New → Contacted → Trial Booked → Trial Done → Converted / Lost',
      'Lead Source attribution (Instagram, Referral, Walk-in) & Follow-up reminders',
    ],
  },
  {
    id: 'billing-pos',
    title: 'Payments, GST & Store POS',
    subtitle: 'Zero revenue leakage at the front desk',
    items: [
      'Split payment modes: Cash, UPI, Card, Cheque & Wallet / Advance balance',
      'Installments tracking with automated pending dues WhatsApp payment links',
      'Branded GST Invoices & thermal/PDF receipts sent instantly on WhatsApp',
      'Supplement & Merch Store POS counter with supplier stock-in & low-stock alerts',
      'Daily Cash Register Day-Close, Refunds audit & Vendor expense P&L tracking',
    ],
  },
  {
    id: 'attendance-classes',
    title: 'Attendance, Biometric & Classes',
    subtitle: 'Seamless floor access and studio scheduling',
    items: [
      'QR code scan, mobile number lookup & Biometric hardware user sync',
      'Peak-hours occupancy heatmap & 7/15/30-day absent member detection',
      'Weekly Timetable for Yoga, Zumba, CrossFit, PT & Swimming slots',
      'Room/Studio capacity management with automated waitlists & cancellation cutoffs',
      'Locker assignment with expiry & equipment warranty / maintenance ticketing',
    ],
  },
  {
    id: 'reports-branch',
    title: '14+ Reports & Multi-Branch',
    subtitle: 'Real-time clarity across every city & studio',
    items: [
      'Collection (mode-wise), Monthly/Plan-wise Revenue & Pending Dues aging',
      'Retention & Lifetime Value (LTV), New Joinings vs Churn & Discount/Refund audit',
      'Trainer-wise performance, PT sessions completed & commission payout sheets',
      'Multi-branch comparison dashboard & one-click member/staff branch transfer',
      'Scheduled daily/weekly Excel & PDF reports delivered straight to Owner email',
    ],
  },
];

export const PERMISSIONS_MATRIX = [
  { module: 'Dashboard (Revenue)', owner: 'Full', manager: 'Full', reception: 'Limited', trainer: 'No', accountant: 'Full' },
  { module: 'Members', owner: 'Full', manager: 'Full', reception: 'Add / Edit', trainer: 'Assigned', accountant: 'View' },
  { module: 'Plans & Offers', owner: 'Full', manager: 'View / Edit', reception: 'View', trainer: 'No', accountant: 'View' },
  { module: 'Payments & Invoices', owner: 'Full', manager: 'Full', reception: 'Collect', trainer: 'No', accountant: 'Full' },
  { module: 'Refunds / Discounts', owner: 'Yes', manager: 'Approve', reception: 'Request', trainer: 'No', accountant: 'No' },
  { module: 'Attendance & Biometric', owner: 'Full', manager: 'Full', reception: 'Full', trainer: 'Own Members', accountant: 'View' },
  { module: 'Leads / Enquiries', owner: 'Full', manager: 'Full', reception: 'Full', trainer: 'No', accountant: 'No' },
  { module: 'Classes & Bookings', owner: 'Full', manager: 'Full', reception: 'Book', trainer: 'Own Classes', accountant: 'No' },
  { module: 'Staff & Payroll', owner: 'Full', manager: 'View', reception: 'No', trainer: 'Own', accountant: 'Full' },
  { module: 'Expenses & P&L', owner: 'Full', manager: 'Add', reception: 'No', trainer: 'No', accountant: 'Full' },
  { module: 'Marketing Campaigns', owner: 'Full', manager: 'Full', reception: 'No', trainer: 'No', accountant: 'No' },
  { module: 'Reports & Exports', owner: 'Full', manager: 'Branch', reception: 'Daily Only', trainer: 'Own', accountant: 'Financial' },
  { module: 'Settings & Delete Data', owner: 'Full', manager: 'Limited', reception: 'No', trainer: 'No', accountant: 'No' },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For boutique studios & newly launched single gyms',
    monthlyPrice: 1499,
    yearlyPrice: 1199,
    highlighted: false,
    limits: 'Up to 250 Members • 1 Branch • 3 Staff Logins',
    features: [
      'Gym Owner & Receptionist Panels',
      'Member Directory & Plan Management',
      'QR Code Attendance & Live Check-in',
      'UPI / Cash Billing & GST Receipts',
      'Basic Expiry Reminders (Email/App)',
      'Gym Public Enquiry Page',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Most popular for growing gyms automating renewals',
    monthlyPrice: 2999,
    yearlyPrice: 2399,
    highlighted: true,
    badge: 'Most Popular',
    limits: 'Up to 1,000 Members • 2 Branches • 10 Staff Logins',
    features: [
      'Everything in Starter, plus:',
      'Trainer Panel & Workout / Diet Builder',
      'WhatsApp Automations (Join, Expiry, Absent)',
      'Leads CRM Pipeline & Trial Tracking',
      'Group Class Timetable & Waitlists',
      '14+ Exportable Excel / PDF Reports',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For high-volume fitness clubs with trainers & retail',
    monthlyPrice: 4999,
    yearlyPrice: 3999,
    highlighted: false,
    limits: 'Unlimited Members • 5 Branches • Unlimited Staff',
    features: [
      'Everything in Growth, plus:',
      'Branded Member App (Android + iOS)',
      'Biometric Hardware Device Sync',
      'Supplement Store POS & Inventory',
      'Lockers, Equipment & Maintenance Logs',
      'Staff Payroll, Shifts & PT Commissions',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Custom white-label SaaS for franchises & chains',
    monthlyPrice: null,
    yearlyPrice: null,
    customPriceLabel: 'Custom',
    highlighted: false,
    limits: 'Unlimited Branches • Dedicated Cloud • Custom API',
    features: [
      'Super Admin Multi-Tenant Control Tower',
      '100% White-Label Domain & Mobile Apps',
      'Multi-Branch Financial Consolidation',
      'Custom Role Permissions & Audit Logs',
      'Dedicated Onboarding & Priority SLA',
      'Reseller & Partner Revenue Sharing',
    ],
  },
];

export const PRICING_ADDONS = [
  {
    title: 'Extra Gym Branch',
    price: '₹999 / month',
    desc: 'Add additional studio locations with unified owner reporting and cross-branch member transfers.',
  },
  {
    title: 'WhatsApp & SMS Credit Pack',
    price: '₹799 / 5,000 msgs',
    desc: 'Pre-approved DLT & WhatsApp Business templates for instant receipts, birthday offers, and renewals.',
  },
  {
    title: 'Biometric Device Bridge',
    price: '₹499 / month',
    desc: 'Real-time cloud sync with eSSL, ZKTeco, and Matrix fingerprint or face-recognition turnstiles.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Before GymPro, our reception lost track of 30+ renewals every month. Automated 7-day WhatsApp payment links recovered ₹1.4 Lakhs in the very first 45 days.',
    author: 'Rohan Malhotra',
    role: 'Founder, IronPulse Fitness (3 Branches, Delhi NCR)',
    stat: '+42% Renewals',
  },
  {
    quote:
      'The separate Staff Panel keeps revenue and payroll hidden while letting my front desk handle QR check-ins, POS supplement sales, and cash day-close in minutes.',
    author: 'Sneha Deshmukh',
    role: 'Owner, Elevate Yoga & Strength Studio (Pune)',
    stat: '15 hrs/wk Saved',
  },
  {
    quote:
      'Members love the branded app for class waitlists and workout logs, and our trainers track their PT commissions transparently without Excel spreadsheets.',
    author: 'Vikramjit Gill',
    role: 'Director, Titan Barbell Club (Chandigarh)',
    stat: '94% Retention',
  },
];

export const BLOG_GUIDES = [
  {
    category: 'Retention Playbook',
    readTime: '5 min read',
    title: 'How the "7-Day Absent" WhatsApp Trigger Cuts Monthly Gym Churn by 31%',
    excerpt:
      'Most cancellations happen silently two weeks after a member stops visiting. Learn how automated attendance nudges bring them back before expiry.',
    image: checkinQrImg,
  },
  {
    category: 'Operations & Payroll',
    readTime: '6 min read',
    title: 'Structuring Front Desk vs. Trainer Permissions Without Sharing Revenue Totals',
    excerpt:
      'A practical permissions blueprint covering View, Add, Edit, Delete, and Export access across Reception, Managers, Trainers, and Accountants.',
    image: trainerPtImg,
  },
  {
    category: 'Studio Growth',
    readTime: '4 min read',
    title: 'Turning Your Group Class Timetable Into a High-Converting Public Trial Funnel',
    excerpt:
      'Publish live Yoga, Zumba, and HIIT schedules on your Gym Public Page with instant WhatsApp enquiry capture and free trial passes.',
    image: groupClassImg,
  },
];

export const BUILD_ROADMAP = [
  {
    phase: 'Sprint 1–2 • Foundation',
    title: 'Multi-Tenant Core, OTP Login & Roles',
    desc: 'Super Admin workspace, branch setup, custom RBAC permissions matrix, and white-label gym profiles.',
  },
  {
    phase: 'Sprint 3–6 • Revenue Engine',
    title: 'Members, Plans, GST Invoices & WhatsApp',
    desc: 'Complete onboarding forms (PAR-Q + digital consent), split payments, Razorpay links, and automated receipts.',
  },
  {
    phase: 'Sprint 7–10 • Scale & Launch',
    title: 'QR/Biometric Attendance, Analytics & Beta',
    desc: 'Live floor check-in, expiry nudges, 14+ owner reports, SaaS subscription billing, and pilot gym rollout.',
  },
  {
    phase: 'Phase 2 & 3 • Ecosystem',
    title: 'Member App, Store POS, Multi-Branch & AI',
    desc: 'Native iOS/Android member app, supplement inventory, locker management, and AI workout insights.',
  },
];
