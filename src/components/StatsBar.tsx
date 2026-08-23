import { DynamicIcon } from './DynamicIcon';

interface StatsBarProps {
  statistics: any;
}

export function StatsBar({ statistics }: StatsBarProps) {
  const rawItems = statistics?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultStats)
    .filter((i: any) => i.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  if (!items.length) return null;

  return (
    <section className="py-10 bg-[#0a2229]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          {items.map((stat: any) => (
            <div key={stat.id || stat.label} className="flex flex-col items-center text-center gap-2">
              <DynamicIcon name={stat.icon || 'Building2'} className="size-6 text-[#3ddc97]" />
              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{stat.value}</p>
              <p className="text-xs sm:text-sm font-medium text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultStats = [
  { id: 'stat-1', label: 'Buildings Maintained', value: '250+', icon: 'Building2', enabled: true },
  { id: 'stat-2', label: 'Happy Clients', value: '120+', icon: 'Smile', enabled: true },
  { id: 'stat-3', label: 'Years of Experience', value: '15+', icon: 'Award', enabled: true },
  { id: 'stat-4', label: 'Expert Engineers', value: '50+', icon: 'HardHat', enabled: true },
  { id: 'stat-5', label: 'Client Retention', value: '98%', icon: 'Anchor', enabled: true },
  { id: 'stat-6', label: 'Support Available', value: '24/7', icon: 'Headset', enabled: true },
];
