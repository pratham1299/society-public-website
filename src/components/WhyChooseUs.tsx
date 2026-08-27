import { CheckCircle2, Users, Clock, FileText, Settings, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface WhyChooseUsProps {
  whyChooseUs: any;
}

export function WhyChooseUs({ whyChooseUs }: WhyChooseUsProps) {
  if (!whyChooseUs) return null;

  const points = (whyChooseUs.points || []).slice(0, 4);

  // Map icons based on titles or just cycle through a predefined set matching the design
  const getIcon = (index: number) => {
    switch (index) {
      case 0: return <Users className="size-6 text-[#00A859]" />;
      case 1: return <Clock className="size-6 text-[#00A859]" />;
      case 2: return <FileText className="size-6 text-[#00A859]" />;
      case 3: return <Settings className="size-6 text-[#00A859]" />;
      default: return <CheckCircle2 className="size-6 text-[#00A859]" />;
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: Image */}
          <div className="relative">
             <div className="rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src={whyChooseUs.image || 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1931&auto=format&fit=crop'} 
                  alt="Team inspecting a building" 
                  className="w-full h-[400px] lg:h-[600px] object-cover"
                />
             </div>
             {/* Small floating badge */}
             <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 hidden md:flex items-center gap-4">
                <div className="w-12 h-12 bg-[#e6f3ee] rounded-full flex items-center justify-center">
                   <Users className="size-6 text-[#00A859]" />
                </div>
                <div>
                   <p className="font-bold text-gray-900 text-lg">250+</p>
                   <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Expert Engineers</p>
                </div>
             </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="mb-8">
               <span className="text-xs font-bold text-[#00A859] tracking-widest uppercase mb-3 block">
                 {whyChooseUs.badge || 'WHY CHOOSE US'}
               </span>
               <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a] mb-6 leading-tight">
                 {whyChooseUs.title}
               </h2>
               <p className="text-[#6b7280] text-lg mb-6 leading-relaxed">
                 {whyChooseUs.subtitle}
               </p>
               <Link to="/about" className="inline-flex items-center gap-2 text-[#00A859] font-bold hover:underline mb-10">
                  Learn More About Us <ArrowRight className="size-4" />
               </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {points.map((point: any, idx: number) => (
                <div key={idx} className="flex flex-col gap-3">
                  <div className="w-14 h-14 rounded-full bg-[#e6f3ee] flex items-center justify-center mb-1">
                     {getIcon(idx)}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{point.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{point.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
