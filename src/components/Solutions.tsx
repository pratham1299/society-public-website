import { ArrowLeft, ArrowRight, Zap, Thermometer, Shield, Droplet, Battery, Leaf, Settings } from 'lucide-react';
import { useRef } from 'react';

interface SolutionsProps {
  solutions: any;
}

export function Solutions({ solutions }: SolutionsProps) {
  if (!solutions) return null;

  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case 'zap': return <Zap className="size-6 text-white" />;
      case 'thermometer': return <Thermometer className="size-6 text-white" />;
      case 'shield': return <Shield className="size-6 text-white" />;
      case 'droplet': return <Droplet className="size-6 text-white" />;
      case 'battery': return <Battery className="size-6 text-white" />;
      case 'leaf': return <Leaf className="size-6 text-white" />;
      default: return <Settings className="size-6 text-white" />;
    }
  };

  const services = solutions.items || [];

  return (
    <section className="py-20 lg:py-28 bg-[#f4f7f6] overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
           <div>
             <span className="text-xs font-bold text-[#00A859] tracking-widest uppercase mb-3 block">
               OUR SERVICES
             </span>
             <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a] max-w-xl leading-tight">
               {solutions.title}
             </h2>
           </div>
           
           <div className="flex items-center gap-3">
              <button 
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#00A859] hover:border-[#00A859] hover:text-white transition-colors bg-white text-gray-700 shadow-sm"
              >
                <ArrowLeft className="size-5" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#00A859] hover:border-[#00A859] hover:text-white transition-colors bg-white text-gray-700 shadow-sm"
              >
                <ArrowRight className="size-5" />
              </button>
           </div>
        </div>

        {/* Carousel */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {services.map((item: any, idx: number) => {
            const defaultImages = [
              'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=500&q=80',
              'https://images.unsplash.com/photo-1581092921461-7031e4bf0e5f?w=500&q=80',
              'https://images.unsplash.com/photo-1616422285623-14ff0183b38c?w=500&q=80',
              'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=500&q=80',
              'https://images.unsplash.com/photo-1599557434251-50e054baecfc?w=500&q=80',
              'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80'
            ];
            const bgImage = defaultImages[idx % defaultImages.length];

            return (
              <div key={idx} className="min-w-[300px] max-w-[300px] md:min-w-[350px] md:max-w-[350px] snap-start shrink-0 relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-visible group hover:shadow-lg transition-shadow">
                 <div className="h-48 w-full rounded-t-2xl overflow-hidden relative">
                    <img src={bgImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 </div>
                 
                 {/* Floating Icon */}
                 <div className="absolute top-[164px] left-6 w-14 h-14 bg-[#00A859] rounded-full flex items-center justify-center border-4 border-white shadow-md z-10">
                    {getIcon(item.icon)}
                 </div>

                 <div className="pt-12 pb-8 px-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                 </div>
              </div>
            );
          })}
        </div>

      </div>
      <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; }`}</style>
    </section>
  );
}
