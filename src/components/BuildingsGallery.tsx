import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';

interface BuildingsGalleryProps {
  buildingsGallery: any;
  full?: boolean;
}

export function BuildingsGallery({ buildingsGallery, full }: BuildingsGalleryProps) {
  const title = buildingsGallery?.title || 'Buildings We Maintain';
  const subtitle = buildingsGallery?.subtitle || '';
  const rawItems = buildingsGallery?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultItems)
    .filter((i: any) => i.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));
  const viewAllText = buildingsGallery?.viewAllText || 'View All Buildings';
  const viewAllLink = buildingsGallery?.viewAllLink || '/buildings';

  if (!items.length) return null;

  return (
    <section className={`py-20 sm:py-24 ${full ? 'bg-white' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
            {subtitle && <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl">{subtitle}</p>}
          </div>
          {!full && (
            <Link to={viewAllLink} className="flex items-center gap-1.5 text-sm font-bold text-[#008060] hover:text-[#00664d] shrink-0">
              {viewAllText}
              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((item: any) => (
            <div key={item.id || item.label} className="group relative rounded-xl overflow-hidden aspect-[4/3] shadow-sm border border-slate-200">
              <img
                src={item.imageUrl}
                alt={item.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 flex items-center gap-2">
                <div className="size-7 rounded-full bg-white/90 flex items-center justify-center text-[#008060] shrink-0">
                  <Building2 className="size-3.5" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-white">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultItems = [
  { id: 'bld-1', label: 'Commercial Offices', imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=450&q=80' },
  { id: 'bld-2', label: 'Apartments & Societies', imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&h=450&q=80' },
  { id: 'bld-3', label: 'Hostels', imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&h=450&q=80' },
  { id: 'bld-4', label: 'Schools & Institutions', imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&h=450&q=80' },
  { id: 'bld-5', label: 'Hospitals', imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&h=450&q=80' },
  { id: 'bld-6', label: 'Retail Buildings', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&h=450&q=80' },
  { id: 'bld-7', label: 'Industrial Buildings', imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&h=450&q=80' },
];
