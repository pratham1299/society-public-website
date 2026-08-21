import { useState } from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { DynamicIcon } from './DynamicIcon';

interface SolutionsProps {
  solutions: any;
}

export function Solutions({ solutions }: SolutionsProps) {
  const title = solutions?.title || 'Tailored Operations Workflows for Every Role';
  const subtitle =
    solutions?.subtitle ||
    'Empower residents, supervisors, specialized field fieldCoordinators, and facility board management with dedicated interfaces.';
  const rawItems = solutions?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultSolutions).filter((i: any) => i.enabled !== false);

  const [activeTab, setActiveTab] = useState(0);

  if (!items.length) return null;
  const current = items[activeTab] || items[0];

  return (
    <section id="solutions" className="py-24 bg-[#0B132B] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
            Role-Based Solutions
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {subtitle}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {items.map((item: any, idx: number) => (
            <button
              key={item.id || idx}
              onClick={() => setActiveTab(idx)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === idx
                  ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                  : 'bg-[#1C2541] text-slate-300 border border-white/10 hover:text-white hover:bg-[#232F54]'
              }`}
            >
              {item.targetAudience}
            </button>
          ))}
        </div>

        {/* Active Solution Content Card */}
        {current && (
          <div className="mt-12 glow-card rounded-3xl p-8 lg:p-12 border border-emerald-500/30 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-4">
                <DynamicIcon name={current.icon || 'ShieldCheck'} className="size-4" />
                <span>{current.targetAudience} Portal</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {current.title}
              </h3>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                {current.description}
              </p>

              <div className="mt-8 flex items-center gap-3">
                <a
                  href="#contact"
                  className="bg-emerald-600 hover:bg-emerald-500 text-xs sm:text-sm font-bold text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg"
                >
                  Explore Role Access
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>

            <div className="bg-[#070D1E]/90 rounded-2xl p-6 border border-white/10 shadow-xl">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4 flex items-center gap-2">
                <ShieldCheck className="size-4" /> Key Capabilities & Benefits
              </h4>
              <ul className="flex flex-col gap-3">
                {(current.benefits || []).map((b: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

const defaultSolutions = [
  {
    id: 'sol-1',
    targetAudience: 'Residents',
    title: 'Seamless Service Experience',
    description: 'Raise maintenance requests in seconds with photo proof, track live field coordinator assignment, and rate service quality upon completion.',
    icon: 'Home',
    benefits: [
      'CSC Hotline & WhatsApp Quick Connect',
      'Instant photo & media upload for complaints',
      'Live status notifications & field coordinator location',
      'Workmanship rating & feedback score',
    ],
    enabled: true,
  },
  {
    id: 'sol-2',
    targetAudience: 'FieldCoordinators',
    title: 'Field Worker Task Management',
    description: 'Dedicated mobile workflow for on-site field coordinators to receive assigned complaints, update progress, and log field coordinator hours.',
    icon: 'Wrench',
    benefits: [
      'Clear daily task queue with priority tags',
      'Instant supervisor dispatch alerts',
      'Before & after photo verification',
      'Parts request & field coordinator task delegation',
    ],
    enabled: true,
  },
  {
    id: 'sol-3',
    targetAudience: 'Supervisors',
    title: 'Ground Operations Control',
    description: 'Manage complaints, allocate fieldCoordinators, monitor SLA risks, and maintain society-level operational quality.',
    icon: 'UserCheck',
    benefits: [
      'Society-scoped real-time dispatch desk',
      'Unclaimed ticket auto-routing & warning timers',
      'Workforce performance breakdown & attendance',
      'SLA breach prevention alerts',
    ],
    enabled: true,
  },
  {
    id: 'sol-4',
    targetAudience: 'Administrators',
    title: 'Complete Enterprise Command',
    description: 'Global control panel to onboard societies, manage supervisors, monitor cross-society analytics, and configure system rules.',
    icon: 'Shield',
    benefits: [
      'Multi-society tenant isolation',
      'Full RBAC role governance',
      'Global audit log inspection & export',
      'Website CMS & general site settings',
    ],
    enabled: true,
  },
];
