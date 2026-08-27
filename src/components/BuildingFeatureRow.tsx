import { DynamicIcon } from './DynamicIcon';

interface BuildingFeatureRowProps {
  items: any[];
}

export function BuildingFeatureRow({ items: rawItems }: BuildingFeatureRowProps) {
  const items = (rawItems?.length > 0 ? rawItems : defaultItems)
    .filter((i: any) => i.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  if (!items.length) return null;

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {items.map((item: any) => (
            <div key={item.id || item.title} className="flex items-start gap-3">
              <DynamicIcon name={item.icon || 'ShieldCheck'} className="size-6 text-[#008060] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultItems = [
  { id: 'bf-1', icon: 'ShieldCheck', title: 'Reliable Service', description: 'Quality maintenance you can trust.' },
  { id: 'bf-2', icon: 'Users', title: 'Expert Team', description: 'Skilled professionals at your service.' },
  { id: 'bf-3', icon: 'Clock', title: 'Timely Support', description: 'Quick response, anytime, anywhere.' },
  { id: 'bf-4', icon: 'Award', title: 'Quality Assurance', description: 'High standards for lasting performance.' },
];
