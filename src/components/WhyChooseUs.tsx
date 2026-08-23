import { CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from './DynamicIcon';

interface WhyChooseUsProps {
  whyChooseUs: any;
}

export function WhyChooseUs({ whyChooseUs }: WhyChooseUsProps) {
  const title = whyChooseUs?.title || 'WHY CHOOSE';
  const highlightedTitle = whyChooseUs?.highlightedTitle || 'BuildCare?';
  const intro =
    whyChooseUs?.intro ||
    "We don't just fix issues, we prevent them. Our AMC approach ensures long term performance and peace of mind.";
  const rawItems = whyChooseUs?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultItems)
    .filter((i: any) => i.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  const report = whyChooseUs?.reportWidget || {};
  const reportTitle = report.title || 'Monthly Building Report';
  const monthLabel = report.monthLabel || '';
  const overallScore = report.overallScore ?? 96;
  const overallLabel = report.overallLabel || 'Good';
  const checklist = (report.checklist?.length > 0 ? report.checklist : defaultChecklist).sort(
    (a: any, b: any) => (a.order || 0) - (b.order || 0)
  );
  const reportStats = (report.stats?.length > 0 ? report.stats : defaultReportStats).sort(
    (a: any, b: any) => (a.order || 0) - (b.order || 0)
  );
  const ctaText = report.ctaText || 'View Sample Report';
  const ctaLink = report.ctaLink || '/resources';

  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (overallScore / 100) * circumference;

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left: intro + cards */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {title} <span className="text-[#008060]">{highlightedTitle}</span>
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed max-w-md">{intro}</p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {items.map((item: any) => (
                <div key={item.id || item.title} className="p-5 rounded-xl border border-slate-200 hover:border-[#008060]/40 hover:shadow-sm transition-all">
                  <div className="size-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#008060] mb-3">
                    <DynamicIcon name={item.icon || 'ShieldCheck'} className="size-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Monthly report widget */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wide">{reportTitle}</h3>
              {monthLabel && <span className="text-xs font-semibold text-slate-500">{monthLabel}</span>}
            </div>

            <div className="mt-5 flex items-center gap-6">
              {/* Donut */}
              <div className="relative size-28 shrink-0">
                <svg viewBox="0 0 100 100" className="size-28 -rotate-90">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#E2E8F0" strokeWidth="10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#008060"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-extrabold text-slate-900">{overallScore}%</span>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Overall Health Score</p>
                <p className="text-sm font-bold text-[#008060]">{overallLabel}</p>
              </div>

              {/* Checklist */}
              <ul className="flex-1 flex flex-col gap-1.5 min-w-0">
                {checklist.map((row: any) => (
                  <li key={row.id || row.label} className="flex items-center justify-between gap-2 text-xs">
                    <span className="flex items-center gap-1.5 text-slate-600 truncate">
                      {row.status === 'attention' ? (
                        <AlertCircle className="size-3.5 text-amber-500 shrink-0" />
                      ) : (
                        <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                      )}
                      <span className="truncate">{row.label}</span>
                    </span>
                    <span className={`font-semibold shrink-0 ${row.status === 'attention' ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {row.status === 'attention' ? 'Attention' : 'Good'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-slate-100">
              {reportStats.map((s: any) => (
                <div key={s.id || s.label} className="text-center">
                  <p className="text-lg font-extrabold text-slate-900">{s.value}</p>
                  <p className="text-[10px] font-medium text-slate-500 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>

            <Link
              to={ctaLink}
              className="mt-5 flex items-center gap-1.5 text-sm font-bold text-[#008060] hover:text-[#00664d]"
            >
              {ctaText}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const defaultItems = [
  { id: 'wcu-1', icon: 'ShieldCheck', title: 'Preventive First', description: 'Identify issues before they become costly breakdowns.', enabled: true },
  { id: 'wcu-2', icon: 'Users', title: 'Dedicated Team', description: 'A responsible team assigned exclusively to your building.', enabled: true },
  { id: 'wcu-3', icon: 'ClipboardCheck', title: 'Scheduled Inspections', description: 'Regular planned inspections for all critical systems.', enabled: true },
  { id: 'wcu-4', icon: 'FileText', title: 'Digital Reports', description: 'Transparent reports with photos, status and recommendations.', enabled: true },
  { id: 'wcu-5', icon: 'ShieldQuestion', title: 'Transparent Scope', description: 'Clear scope. No hidden costs or last-minute confusion.', enabled: true },
  { id: 'wcu-6', icon: 'Headset', title: 'Quick Response', description: '24/7 support with quick response for emergency breakdowns.', enabled: true },
];

const defaultChecklist = [
  { id: 'chk-1', label: 'Electrical Systems', status: 'good' },
  { id: 'chk-2', label: 'HVAC Systems', status: 'good' },
  { id: 'chk-3', label: 'Fire Safety Systems', status: 'good' },
  { id: 'chk-4', label: 'Plumbing Systems', status: 'attention' },
  { id: 'chk-5', label: 'Civil & Structure', status: 'good' },
  { id: 'chk-6', label: 'DG & Power Backup', status: 'good' },
];

const defaultReportStats = [
  { id: 'rs-1', label: 'Inspections Completed', value: '20' },
  { id: 'rs-2', label: 'Issues Closed', value: '18' },
  { id: 'rs-3', label: 'Open Issues', value: '02' },
  { id: 'rs-4', label: 'Preventive Tasks Completed', value: '96%' },
];
