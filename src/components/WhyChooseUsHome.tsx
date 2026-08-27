import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from './DynamicIcon';

interface WhyChooseUsHomeProps {
  homeWhyChooseUs: any;
}

export function WhyChooseUsHome({ homeWhyChooseUs }: WhyChooseUsHomeProps) {
  const badge = homeWhyChooseUs?.badge || 'WHY CHOOSE US';
  const title = homeWhyChooseUs?.title || 'Your Building,';
  const highlightedTitle = homeWhyChooseUs?.highlightedTitle || 'Our Responsibility';
  const intro =
    homeWhyChooseUs?.intro ||
    'We combine technology, skilled manpower and a proactive approach to deliver the best AMC experience for your property.';
  const image =
    homeWhyChooseUs?.image ||
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&h=700&q=80';
  const learnMoreText = homeWhyChooseUs?.learnMoreText || 'Learn More About Us';
  const learnMoreLink = homeWhyChooseUs?.learnMoreLink || '/about';
  const rawItems = homeWhyChooseUs?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultItems)
    .filter((i: any) => i.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,340px)_minmax(0,340px)_1fr] gap-8 items-center">
          <div className="rounded-2xl overflow-hidden aspect-[4/3]">
            <img src={image} alt="" className="w-full h-full object-cover" />
          </div>

          <div>
            <span className="text-xs font-bold text-[#008060] uppercase tracking-widest">{badge}</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {title}
              <br />
              <span className="text-[#008060]">{highlightedTitle}</span>
            </h2>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">{intro}</p>
            <Link to={learnMoreLink} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#008060] hover:text-[#00664d]">
              {learnMoreText}
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-6">
            {items.map((item: any) => (
              <div key={item.id || item.title} className="flex flex-col items-start gap-3">
                <div className="size-12 rounded-full bg-[#0a2229] flex items-center justify-center text-white shrink-0">
                  <DynamicIcon name={item.icon || 'ShieldCheck'} className="size-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const defaultItems = [
  { id: 'hwcu-1', icon: 'Users', title: 'Experienced Team', description: 'Our trained professionals ensure top quality maintenance.', enabled: true },
  { id: 'hwcu-2', icon: 'Headset', title: 'Quick Response', description: 'Quick response and smart resolution for every service call.', enabled: true },
  { id: 'hwcu-3', icon: 'FileBarChart2', title: 'Smart Reporting', description: 'Digital reports and transparency at every step.', enabled: true },
  { id: 'hwcu-4', icon: 'FileText', title: 'Customized Plans', description: "AMC plans tailored to your building's unique requirements.", enabled: true },
];
