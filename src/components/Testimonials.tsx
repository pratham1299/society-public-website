import { Star, Quote } from 'lucide-react';

interface TestimonialsProps {
  testimonials: any;
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const title = testimonials?.title || 'Trusted by Building Owners & Facility Managers';
  const subtitle =
    testimonials?.subtitle ||
    'See how buildings across categories stay safe and well-maintained with BuildCare AMC plans.';
  const rawItems = testimonials?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultTestimonials).filter((i: any) => i.enabled !== false);

  if (!items.length) return null;

  return (
    <section className="py-20 sm:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-[#008060] uppercase tracking-widest bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100">
            Client Success Stories
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <p className="mt-4 text-base text-slate-600">{subtitle}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item: any, idx: number) => (
            <div
              key={item.id || idx}
              className="bg-white relative rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-[#008060]/30 hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating || 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <Quote className="size-8 text-emerald-100 mb-2" />
                <p className="text-sm sm:text-base text-slate-700 italic leading-relaxed">"{item.content}"</p>
              </div>

              <div className="mt-8 flex items-center gap-4 pt-6 border-t border-slate-100">
                {item.avatar ? (
                  <img src={item.avatar} alt={item.name} className="size-12 rounded-full object-cover border border-slate-200 shrink-0" />
                ) : (
                  <div className="size-12 rounded-full bg-[#008060] flex items-center justify-center text-white font-bold shrink-0">
                    {item.name ? item.name.charAt(0) : 'B'}
                  </div>
                )}
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                  <p className="text-xs text-[#008060] font-semibold">{item.role || 'Facility Manager'}</p>
                  {item.society && <p className="text-[11px] text-slate-500">{item.society}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultTestimonials = [
  {
    id: 'test-1',
    name: 'Rajesh Sharma',
    role: 'Facility Head',
    society: 'Business Park, Jaipur',
    content: 'BuildCare’s preventive maintenance approach has cut our breakdown incidents dramatically. The monthly digital reports give our management complete visibility.',
    avatar: '',
    rating: 5,
    enabled: true,
  },
  {
    id: 'test-2',
    name: 'Priya Mehta',
    role: 'Society Secretary',
    society: 'Emerald Apartments',
    content: 'The dedicated team and scheduled inspections mean issues are caught early. Response time for emergencies has always been under the promised SLA.',
    avatar: '',
    rating: 5,
    enabled: true,
  },
  {
    id: 'test-3',
    name: 'Vikramaditya Rao',
    role: 'Operations Manager',
    society: 'Riverside Industrial Estate',
    content: 'Transparent scope, no hidden costs, and quick response — exactly what we needed for our industrial facility’s AMC.',
    avatar: '',
    rating: 5,
    enabled: true,
  },
];
