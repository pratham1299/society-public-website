import { Star, Quote } from 'lucide-react';

interface TestimonialsProps {
  testimonials: any;
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const title = testimonials?.title || 'Trusted by Community Leaders & Facility Heads';
  const subtitle =
    testimonials?.subtitle ||
    'See how residential societies and facility board managers transform operational efficiency with Enviro SocietyOS.';
  const rawItems = testimonials?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultTestimonials).filter((i: any) => i.enabled !== false);

  if (!items.length) return null;

  return (
    <section id="testimonials" className="py-24 bg-[#070D1E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
            Client Success Stories
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {subtitle}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item: any, idx: number) => (
            <div
              key={item.id || idx}
              className="glow-card relative rounded-2xl p-8 border border-white/10 flex flex-col justify-between hover:border-emerald-500/40"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating || 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <Quote className="size-8 text-emerald-500/20 mb-2" />
                <p className="text-sm sm:text-base text-slate-200 italic leading-relaxed">
                  "{item.content}"
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4 pt-6 border-t border-white/10">
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="size-12 rounded-full object-cover border border-emerald-500/40 shrink-0"
                  />
                ) : (
                  <div className="size-12 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold shrink-0">
                    {item.name ? item.name.charAt(0) : 'E'}
                  </div>
                )}
                <div>
                  <h4 className="text-sm font-bold text-white">{item.name}</h4>
                  <p className="text-xs text-emerald-400">{item.role || 'Board President'}</p>
                  {item.society && <p className="text-[11px] text-slate-400">{item.society}</p>}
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
    role: 'Board President',
    society: 'Vatika City & INXT Complex',
    content: 'Enviro Integrated Facility Management completely transformed our society operations. Complaint resolution times dropped by 60%, and residents love the CSC hotline and live app tracking.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    enabled: true,
  },
  {
    id: 'test-2',
    name: 'Priya Mehta',
    role: 'Head of Maintenance',
    society: 'Emerald Towers',
    content: 'The supervisor dispatch workflow and OEM lift/HVAC management are unmatched. We can track every plumber, electrician, and security officer in real-time with zero ambiguity.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    enabled: true,
  },
  {
    id: 'test-3',
    name: 'Vikramaditya Rao',
    role: 'Facility Manager',
    society: 'Palm Meadows Gated Community',
    content: 'The multi-tenant architecture, automated boom barrier controls, and granular audit logs give our management committee complete peace of mind.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    enabled: true,
  },
];
