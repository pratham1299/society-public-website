import { ArrowRight, AlertTriangle, Calendar, Smartphone, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroProps {
  hero: any;
  statistics?: any;
}

export function Hero({ hero, statistics }: HeroProps) {
  if (!hero) return null;

  const titleParts = (hero.title || '').split('Problems Begin.');
  const primaryCtaText = hero.primaryCtaText || 'Get AMC Proposal';
  const primaryCtaLink = hero.primaryCtaLink || '/contact';
  const secondaryCtaText = hero.secondaryCtaText || 'Our Approach';
  const secondaryCtaLink = hero.secondaryCtaLink || '/approach';
  const statsItems = (statistics?.items || []).filter((s: any) => s.enabled);

  return (
    <section className="relative bg-[#f4f7f6] pt-12 lg:pt-20 pb-16 lg:pb-24 overflow-hidden">
      
      {/* Background decoration (optional diagonal cut) */}
      <div className="absolute inset-0 z-0 hidden lg:block">
         <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-white" style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#111827] leading-[1.1] tracking-tight mb-6">
              {titleParts[0]}
              {titleParts.length > 1 && (
                <span className="text-[#008751]">Problems Begin.</span>
              )}
            </h1>
            
            <p className="text-lg text-[#6b7280] mb-10 leading-relaxed">
              {hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
              <Link
                to={primaryCtaLink}
                className="w-full sm:w-auto bg-[#092a1d] hover:bg-[#008751] text-white font-bold px-8 py-4 rounded-md transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                {primaryCtaText} <ArrowRight className="size-5" />
              </Link>
              <Link
                to={secondaryCtaLink}
                className="w-full sm:w-auto bg-transparent border-2 border-[#092a1d] text-[#092a1d] hover:bg-[#092a1d] hover:text-white font-bold px-8 py-3.5 rounded-md transition-colors flex items-center justify-center gap-2"
              >
                {secondaryCtaText} <ArrowRight className="size-5" />
              </Link>
            </div>

            {/* Mobile App Promo */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
               <div className="bg-[#e6f3ee] p-3 rounded-full shrink-0">
                  <Smartphone className="size-6 text-[#008751]" />
               </div>
               <div>
                  <p className="text-sm font-semibold text-gray-800 mb-2">Manage, track & raise requests on the go.</p>
                  <div className="flex items-center gap-2">
                     <span className="text-xs bg-black text-white px-3 py-1.5 rounded font-medium cursor-pointer hover:bg-gray-800">Google Play</span>
                     <span className="text-xs bg-black text-white px-3 py-1.5 rounded font-medium cursor-pointer hover:bg-gray-800">App Store</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Column: Visual Card */}
          <div className="relative">
             {/* Large background image for the right side */}
             <div className="hidden lg:block absolute inset-0 -right-20 -top-10 -bottom-10 rounded-2xl overflow-hidden shadow-2xl z-0" style={{ transform: 'perspective(1000px) rotateY(-5deg) scale(0.9)' }}>
                <img src={hero.heroImage} alt="Modern building" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#092a1d]/20"></div>
             </div>

             {/* Floating Building Status Card */}
             <div className="relative z-10 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-6 md:p-8 max-w-sm mx-auto lg:ml-auto lg:mr-0 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                   <h3 className="text-sm font-bold text-gray-400 tracking-wider">YOUR BUILDING STATUS</h3>
                   <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-gray-300"></div>
                   </div>
                </div>

                <div className="space-y-4 mb-6">
                   {statsItems.map((item: any) => {
                      const isAlert = item.value.toLowerCase().includes('issue');
                      return (
                         <div key={item.id} className="flex justify-between items-center py-1">
                            <span className="font-semibold text-gray-800 text-sm">{item.label}</span>
                            <div className="flex items-center gap-2">
                               <span className={`text-xs font-bold ${isAlert ? 'text-[#dc2626]' : 'text-gray-500'}`}>{item.value}</span>
                               <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isAlert ? 'bg-[#fef2f2]' : 'bg-[#e6f3ee]'}`}>
                                  {isAlert ? <AlertTriangle className="size-3 text-[#dc2626]" /> : <Check className="size-3 text-[#008751]" strokeWidth={3} />}
                               </div>
                            </div>
                         </div>
                      );
                   })}
                </div>

                <div className="bg-[#f4f7f6] rounded-xl p-4 flex items-center justify-between">
                   <div>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Next Preventive Maintenance</p>
                      <p className="text-sm font-bold text-gray-800">24 Aug 2025</p>
                   </div>
                   <div className="bg-white p-2 rounded shadow-sm">
                      <Calendar className="size-5 text-[#008751]" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
