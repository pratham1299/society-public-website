import { DynamicIcon } from './DynamicIcon';

interface TrustBarProps {
  trustBar: any;
}

export function TrustBar({ trustBar }: TrustBarProps) {
  const rawItems = trustBar?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultItems)
    .filter((i: any) => i.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  if (!items.length) return null;

  return (
    <section className="bg-[#0a2229]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item: any) => (
            <div key={item.id || item.title} className="flex items-start gap-3">
              <DynamicIcon name={item.icon || 'Smile'} className="size-6 text-[#c8d84a] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultItems = [
  { id: 'tb-1', icon: 'Smile', title: 'Quick Response', description: 'We respond fast and resolve smarter.' },
  { id: 'tb-2', icon: 'Users', title: 'Expert Engineers', description: 'Trained professionals for every service.' },
  { id: 'tb-3', icon: 'Share2', title: '98% Client Retention', description: 'Building trust through quality and reliability.' },
  { id: 'tb-4', icon: 'Headset', title: 'Smart Resolution', description: 'Effective solutions for long-term performance.' },
];
