import { ArrowRight, CalendarClock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from './DynamicIcon';

interface HeroProps {
  hero: any;
}

const statusStyles: Record<string, string> = {
  operational: 'text-emerald-600',
  inspected: 'text-sky-600',
  issue: 'text-amber-600',
};

export function Hero({ hero }: HeroProps) {
  const title = hero?.title || 'We Maintain. You Focus. We Prevent. You Save.';
  const [line1, line2, line3, line4] = title.split('. ').map((l: string, i: number, arr: string[]) =>
    i < arr.length - 1 ? `${l}.` : l
  );
  const subtitle =
    hero?.subtitle ||
    'End-to-end Annual Maintenance Contract solutions for safe, efficient and well-maintained buildings – all year round.';
  const primaryCtaText = hero?.primaryCtaText || 'Get AMC Proposal';
  const primaryCtaLink = hero?.primaryCtaLink || '/contact';
  const secondaryCtaText = hero?.secondaryCtaText || 'Explore More';
  const secondaryCtaLink = hero?.secondaryCtaLink || '/about';
  const heroImage =
    hero?.heroImage ||
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&h=900&q=80';
  const heroImageAlt = hero?.heroImageAlt || 'Modern commercial building maintained by BuildCare';

  const widget = hero?.dashboardWidget || {};
  const widgetTitle = widget.title || 'Building Health Dashboard';
  const widgetItems = (widget.items?.length > 0 ? widget.items : defaultDashboardItems).sort(
    (a: any, b: any) => (a.order || 0) - (b.order || 0)
  );
  const nextMaintenanceLabel = widget.nextMaintenanceLabel || 'Next Preventive Maintenance';
  const nextMaintenanceDate = widget.nextMaintenanceDate || '';

  const highlights = (hero?.highlights?.length > 0 ? hero.highlights : defaultHighlights)
    .filter((h: any) => h.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  return (
    <section className="relative pt-6 pb-16 md:pt-10 md:pb-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              <span className="block">{line1}</span>
              <span className="block">{line2}</span>
              <span className="block text-[#008060]">{line3}</span>
              <span className="block text-[#008060]">{line4}</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-lg leading-relaxed">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-start gap-4">
              <Link
                to={primaryCtaLink}
                className="w-full sm:w-auto bg-[#008060] hover:bg-[#00664d] text-sm sm:text-base font-bold text-white px-7 py-3.5 rounded shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
              >
                {primaryCtaText}
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to={secondaryCtaLink}
                className="w-full sm:w-auto text-sm sm:text-base font-semibold text-slate-800 bg-white border border-slate-300 hover:border-[#008060] hover:text-[#008060] px-7 py-3.5 rounded transition-all flex items-center justify-center gap-2"
              >
                {secondaryCtaText}
                <ArrowRight className="size-4" />
              </Link>
            </div>

            {/* Highlights row */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {highlights.map((h: any) => (
                <div key={h.id || h.label} className="flex flex-col items-start gap-2">
                  <div className="size-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#008060]">
                    <DynamicIcon name={h.icon || 'ShieldCheck'} className="size-4" />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 leading-snug">{h.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image + floating dashboard widget */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-100">
              <img src={heroImage} alt={heroImageAlt} className="w-full h-[380px] sm:h-[460px] object-cover" />
            </div>

            {/* Floating Building Health Dashboard card */}
            <div className="hidden md:block absolute -bottom-10 -right-6 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 p-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">{widgetTitle}</h3>
              </div>
              <ul className="mt-3 flex flex-col gap-2.5">
                {widgetItems.map((item: any) => (
                  <li key={item.id || item.label} className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">{item.label}</span>
                    <span className={`font-bold ${statusStyles[item.statusType] || 'text-emerald-600'}`}>
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
              {nextMaintenanceDate && (
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold text-slate-500">{nextMaintenanceLabel}</p>
                    <p className="text-sm font-extrabold text-slate-900">{nextMaintenanceDate}</p>
                  </div>
                  <div className="size-9 rounded-lg bg-[#008060] flex items-center justify-center text-white shrink-0">
                    <CalendarClock className="size-4" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const defaultDashboardItems = [
  { id: 'dash-1', label: 'Electrical Systems', status: 'Operational', statusType: 'operational' },
  { id: 'dash-2', label: 'HVAC Systems', status: 'Operational', statusType: 'operational' },
  { id: 'dash-3', label: 'Fire Safety Systems', status: 'Inspected', statusType: 'inspected' },
  { id: 'dash-4', label: 'Plumbing Systems', status: '1 Issue Open', statusType: 'issue' },
  { id: 'dash-5', label: 'DG & Power Backup', status: 'Operational', statusType: 'operational' },
];

const defaultHighlights = [
  { id: 'hl-1', icon: 'CalendarCheck', label: 'Planned Maintenance', enabled: true },
  { id: 'hl-2', icon: 'Headset', label: '24/7 Breakdown Support', enabled: true },
  { id: 'hl-3', icon: 'Users', label: 'Skilled & Verified Engineers', enabled: true },
  { id: 'hl-4', icon: 'Cpu', label: 'Technology Driven', enabled: true },
];
