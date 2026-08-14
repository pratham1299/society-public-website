interface StatsBarProps {
  statistics: any;
}

export function StatsBar({ statistics }: StatsBarProps) {
  const rawItems = statistics?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultStats).filter((i: any) => i.enabled !== false);

  if (!items.length) return null;

  return (
    <section className="py-12 border-y border-white/10 bg-[#1C2541]/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((stat: any) => (
            <div key={stat.id || stat.label} className="text-center">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight facility-gradient-text">
                {stat.value}
              </p>
              <p className="mt-2 text-sm sm:text-base font-semibold text-slate-200">{stat.label}</p>
              {stat.subtext && <p className="mt-0.5 text-xs text-emerald-400 font-medium">{stat.subtext}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultStats = [
  { id: 'stat-1', label: 'Managed Communities', value: '150+', subtext: 'Residential & Commercial Complexes', enabled: true },
  { id: 'stat-2', label: 'SLA Compliance Rate', value: '99.4%', subtext: 'On-time complaint resolutions', enabled: true },
  { id: 'stat-3', label: 'Client Service Cell Response', value: '< 10 mins', subtext: '24/7 hotline response time', enabled: true },
  { id: 'stat-4', label: 'Client Satisfaction', value: '4.9 / 5.0', subtext: 'Based on 30,000+ resident ratings', enabled: true },
];
