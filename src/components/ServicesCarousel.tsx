import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DynamicIcon } from './DynamicIcon';

interface ServicesCarouselProps {
  servicesCarousel: any;
}

export function ServicesCarousel({ servicesCarousel }: ServicesCarouselProps) {
  const badge = servicesCarousel?.badge || 'OUR SERVICES';
  const title = servicesCarousel?.title || 'Complete AMC Solutions for Every Need';
  const rawItems = servicesCarousel?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultItems)
    .filter((i: any) => i.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]') as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : 280;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const handleScroll = () => {
      const card = el.querySelector('[data-card]') as HTMLElement | null;
      const step = card ? card.offsetWidth + 20 : 280;
      setActiveIdx(Math.round(el.scrollLeft / step));
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [items.length]);

  if (!items.length) return null;

  return (
    <section className="py-16 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#008060] uppercase tracking-widest">{badge}</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          </div>
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous services"
              className="size-9 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:border-[#008060] hover:text-[#008060] transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next services"
              className="size-9 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:border-[#008060] hover:text-[#008060] transition-colors cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="mt-8 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item: any) => (
            <div
              key={item.id || item.title}
              data-card
              className="snap-start shrink-0 w-[220px] sm:w-[240px] rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative h-32">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute -bottom-4 left-4 size-9 rounded-full bg-[#008060] flex items-center justify-center text-white border-2 border-white">
                  <DynamicIcon name={item.icon || 'Wrench'} className="size-4" />
                </div>
              </div>
              <div className="p-4 pt-6">
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-1.5">
          {items.map((item: any, idx: number) => (
            <span
              key={item.id || idx}
              className={`h-1.5 rounded-full transition-all ${idx === activeIdx ? 'w-6 bg-[#008060]' : 'w-1.5 bg-slate-300'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultItems = [
  { id: 'svc-1', icon: 'Zap', title: 'Electrical Systems', description: 'Installation, maintenance & 24/7 support.', imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=500&h=380&q=80' },
  { id: 'svc-2', icon: 'Wind', title: 'HVAC Systems', description: 'Efficient cooling & heating solutions.', imageUrl: 'https://images.unsplash.com/photo-1621275471769-e6aa344546d5?auto=format&fit=crop&w=500&h=380&q=80' },
  { id: 'svc-3', icon: 'Flame', title: 'Fire Safety Systems', description: 'Inspection, maintenance & compliance.', imageUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=500&h=380&q=80' },
  { id: 'svc-4', icon: 'Droplets', title: 'Plumbing Systems', description: 'Preventive care & timely repairs.', imageUrl: 'https://images.unsplash.com/photo-1607472829322-eb93a757f053?auto=format&fit=crop&w=500&h=380&q=80' },
  { id: 'svc-5', icon: 'BatteryCharging', title: 'DG & Power Backup', description: 'Reliable backup for uninterrupted operations.', imageUrl: 'https://images.unsplash.com/photo-1611365892117-bce8f0eb42c9?auto=format&fit=crop&w=500&h=380&q=80' },
  { id: 'svc-6', icon: 'Sparkles', title: 'Housekeeping Services', description: 'Clean, safe & healthy environments.', imageUrl: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=500&h=380&q=80' },
];
