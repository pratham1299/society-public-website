import { DynamicIcon } from './DynamicIcon';

interface FeatureStripProps {
  highlights: any[];
}

export function FeatureStrip({ highlights }: FeatureStripProps) {
  const items = (highlights?.length > 0 ? highlights : defaultHighlights)
    .filter((h: any) => h.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  if (!items.length) return null;

  return (
    <section className="bg-slate-100 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {items.map((h: any) => (
            <div key={h.id || h.label} className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#008060] shrink-0">
                <DynamicIcon name={h.icon || 'ShieldCheck'} className="size-5" />
              </div>
              <span className="text-sm font-semibold text-slate-700 leading-snug">{h.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultHighlights = [
  { id: 'hl-1', icon: 'CalendarCheck', label: 'Planned Maintenance', enabled: true },
  { id: 'hl-2', icon: 'Headset', label: 'Breakdown Support', enabled: true },
  { id: 'hl-3', icon: 'Users', label: 'Skilled & Verified Engineers', enabled: true },
  { id: 'hl-4', icon: 'Cpu', label: 'Technology Driven', enabled: true },
];
