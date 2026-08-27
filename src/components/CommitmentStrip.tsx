import { DynamicIcon } from './DynamicIcon';

interface CommitmentStripProps {
  items: any[];
  title?: string;
}

export function CommitmentStrip({ items: rawItems, title }: CommitmentStripProps) {
  const items = (rawItems?.length > 0 ? rawItems : defaultItems)
    .filter((i: any) => i.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  if (!items.length) return null;

  return (
    <section className="bg-slate-100 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {title && (
          <div className="flex items-center justify-center gap-4 mb-10">
            <span className="h-px w-10 bg-slate-300" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{title}</h2>
            <span className="h-px w-10 bg-slate-300" />
          </div>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {items.map((item: any) => (
            <div key={item.id || item.title} className="flex flex-col items-center text-center gap-3">
              <div className="size-14 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#008060] shadow-sm">
                <DynamicIcon name={item.icon || 'ShieldCheck'} className="size-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultItems = [
  { id: 'ap-1', icon: 'ShieldCheck', title: 'Our Commitment', description: 'We are committed to safety, quality and long-term performance of every building we maintain.' },
  { id: 'ap-2', icon: 'UserCog', title: 'Our Approach', description: 'Preventive, systematic and data-driven maintenance that reduces downtime and extends asset life.' },
  { id: 'ap-3', icon: 'BadgeCheck', title: 'Our Standards', description: 'We follow industry best practices, compliance standards and strict quality controls in all our services.' },
  { id: 'ap-4', icon: 'Users', title: 'Our Team', description: 'Experienced, trained and verified engineers focused on delivering reliable service every time.' },
  { id: 'ap-5', icon: 'Handshake', title: 'Our Promise', description: 'Transparent communication, on-time service and complete accountability in everything we do.' },
];
