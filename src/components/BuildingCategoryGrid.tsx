import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from './DynamicIcon';

interface BuildingCategoryGridProps {
  buildingsPage: any;
}

export function BuildingCategoryGrid({ buildingsPage }: BuildingCategoryGridProps) {
  const sectionHeading = buildingsPage?.sectionHeading || 'We Maintain. You Focus.';
  const rawItems = buildingsPage?.categories || [];
  const items = (rawItems.length > 0 ? rawItems : defaultItems)
    .filter((i: any) => i.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  if (!items.length) return null;

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className="h-px w-10 bg-slate-300" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{sectionHeading}</h2>
          <span className="h-px w-10 bg-slate-300" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item: any) => (
            <div key={item.id || item.title} className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3]">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 size-12 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-[#008060]">
                  <DynamicIcon name={item.icon || 'Building2'} className="size-5" />
                </div>
              </div>
              <div className="pt-9 pb-6 px-5 text-center flex-1 flex flex-col">
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed flex-1">{item.description}</p>
                <Link to={item.learnMoreLink || '/services'} className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-bold text-[#008060] hover:text-[#00664d]">
                  Learn More
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultItems = [
  { id: 'bc-1', icon: 'Home', title: 'Residential', description: 'Complete maintenance and AMC solutions for residential properties.', imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&h=500&q=80', learnMoreLink: '/services' },
  { id: 'bc-2', icon: 'Building2', title: 'Commercial', description: 'Reliable facility and building maintenance for commercial spaces.', imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=500&q=80', learnMoreLink: '/services' },
  { id: 'bc-3', icon: 'Building', title: 'Apartments', description: 'End-to-end maintenance support for apartment complexes and societies.', imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&h=500&q=80', learnMoreLink: '/services' },
  { id: 'bc-4', icon: 'Landmark', title: 'Institutions', description: 'Professional maintenance solutions for schools, offices and institutional buildings.', imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&h=500&q=80', learnMoreLink: '/services' },
];
