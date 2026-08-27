import { Building2 } from 'lucide-react';

interface BuildingsHeroProps {
  buildingsPage: any;
}

export function BuildingsHero({ buildingsPage }: BuildingsHeroProps) {
  const badge = buildingsPage?.badge || 'BUILDINGS WE MAINTAIN';
  const title = buildingsPage?.title || 'BUILDINGS';
  const highlightedTitle = buildingsPage?.highlightedTitle || 'WE MAINTAIN';
  const subtitle = buildingsPage?.subtitle || 'Comprehensive maintenance solutions for every type of property.';
  const image =
    buildingsPage?.heroImage ||
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=700&q=80';

  return (
    <section className="relative bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008060] uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100">
              <Building2 className="size-3.5" />
              {badge}
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              <span className="block">{title}</span>
              <span className="block text-[#008060]">{highlightedTitle}</span>
            </h1>
            <div className="mt-4 w-14 h-1 bg-[#008060] rounded-full" />
            <p className="mt-5 text-base text-slate-600 max-w-md">{subtitle}</p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
            <img src={image} alt="Buildings we maintain" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
