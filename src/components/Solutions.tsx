import { useState } from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from './DynamicIcon';

interface SolutionsProps {
  solutions: any;
}

export function Solutions({ solutions }: SolutionsProps) {
  const title = solutions?.title || 'AMC Plans Built Around Your Building';
  const subtitle =
    solutions?.subtitle ||
    'Choose a maintenance plan tailored to your building type, scope, and budget — with no hidden costs.';
  const rawItems = solutions?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultSolutions).filter((i: any) => i.enabled !== false);

  const [activeTab, setActiveTab] = useState(0);

  if (!items.length) return null;
  const current = items[activeTab] || items[0];

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-[#008060] uppercase tracking-widest bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100">
            AMC Plans
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <p className="mt-4 text-base text-slate-600">{subtitle}</p>
        </div>

        {/* Tab Buttons */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {items.map((item: any, idx: number) => (
            <button
              key={item.id || idx}
              onClick={() => setActiveTab(idx)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === idx
                  ? 'bg-[#008060] text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {item.targetAudience}
            </button>
          ))}
        </div>

        {/* Active Solution Content Card */}
        {current && (
          <div className="mt-12 rounded-3xl p-8 lg:p-12 border border-slate-200 shadow-sm max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-100 text-[#008060] text-xs font-bold mb-4">
                <DynamicIcon name={current.icon || 'ShieldCheck'} className="size-4" />
                <span>{current.targetAudience} Plan</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{current.title}</h3>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">{current.description}</p>

              <div className="mt-8 flex items-center gap-3">
                <Link
                  to="/contact"
                  className="bg-[#008060] hover:bg-[#00664d] text-xs sm:text-sm font-bold text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm"
                >
                  Get This Plan
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#008060] mb-4 flex items-center gap-2">
                <ShieldCheck className="size-4" /> What's Included
              </h4>
              <ul className="flex flex-col gap-3">
                {(current.benefits || []).map((b: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="size-4 text-[#008060] shrink-0 mt-0.5" />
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
    targetAudience: 'Essential',
    title: 'Essential AMC Plan',
    description: 'Core preventive maintenance covering electrical, plumbing, and fire safety systems with quarterly inspections.',
    icon: 'ShieldCheck',
    benefits: [
      'Quarterly preventive inspections',
      'Electrical, plumbing & fire safety coverage',
      'Digital inspection reports',
      'Standard response SLA',
    ],
    enabled: true,
  },
  {
    id: 'sol-2',
    targetAudience: 'Standard',
    title: 'Standard AMC Plan',
    description: 'Comprehensive coverage of all building systems with monthly inspections and a dedicated response team.',
    icon: 'Wrench',
    benefits: [
      'Monthly preventive inspections',
      'All-systems coverage incl. HVAC & DG',
      'Dedicated building team',
      'Priority response SLA',
    ],
    enabled: true,
  },
  {
    id: 'sol-3',
    targetAudience: 'Premium',
    title: 'Premium AMC Plan',
    description: '24/7 on-call engineers, full system coverage, and detailed monthly health reports for critical facilities.',
    icon: 'Sparkles',
    benefits: [
      '24/7 on-call breakdown support',
      'Full system coverage incl. civil & structure',
      'Monthly digital health report',
      'Fastest response SLA',
    ],
    enabled: true,
  },
];
