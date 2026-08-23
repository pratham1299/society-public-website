import { useState } from 'react';

interface ProductShowcaseProps {
  productShowcase: any;
}

export function ProductShowcase({ productShowcase }: ProductShowcaseProps) {
  const title = productShowcase?.title || 'Sample Reports & Inspection Records';
  const subtitle =
    productShowcase?.subtitle ||
    'A look at the digital reports and inspection records you receive as part of every AMC plan.';
  const rawItems = productShowcase?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultShowcaseItems).filter((i: any) => i.enabled !== false);

  const categories = Array.from(new Set(items.map((i: any) => i.category).filter(Boolean)));
  const [selectedCat, setSelectedCat] = useState<string>('ALL');

  const filtered = selectedCat === 'ALL' ? items : items.filter((i: any) => i.category === selectedCat);

  if (!items.length) return null;

  return (
    <section className="py-20 sm:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-[#008060] uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100">
            Sample Reports
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <p className="mt-4 text-base text-slate-600">{subtitle}</p>
        </div>

        {categories.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setSelectedCat('ALL')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCat === 'ALL' ? 'bg-[#008060] text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
              }`}
            >
              All
            </button>
            {categories.map((cat: any) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCat === cat ? 'bg-[#008060] text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((item: any, idx: number) => (
            <div key={item.id || idx} className="group bg-white rounded-2xl p-4 border border-slate-200 shadow-sm overflow-hidden transition-all hover:border-[#008060]/40 hover:shadow-md">
              <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-100">
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt || item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.category && (
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-[#008060] text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-100">
                    {item.category}
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#008060] transition-colors">{item.title}</h3>
                {item.description && <p className="mt-1 text-xs sm:text-sm text-slate-600 line-clamp-2">{item.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultShowcaseItems = [
  {
    id: 'show-1',
    title: 'Monthly Building Health Report',
    description: 'Overall health score, system-by-system status, and completed inspection counts.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&h=562&q=80',
    imageAlt: 'Monthly building health report sample',
    category: 'Reports',
    enabled: true,
  },
  {
    id: 'show-2',
    title: 'Preventive Maintenance Schedule',
    description: 'Planned inspection calendar across electrical, HVAC, fire safety, and civil systems.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&h=562&q=80',
    imageAlt: 'Preventive maintenance schedule sample',
    category: 'Schedules',
    enabled: true,
  },
  {
    id: 'show-3',
    title: 'Issue Tracking & Closure Log',
    description: 'Open and closed issue tracking with photos, status, and recommendations.',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&h=562&q=80',
    imageAlt: 'Issue tracking log sample',
    category: 'Issue Tracking',
    enabled: true,
  },
];
