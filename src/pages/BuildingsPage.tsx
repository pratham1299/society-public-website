import { ShieldCheck, Users, Clock, Award, Building, Home, Briefcase, GraduationCap, Smartphone, HeadphonesIcon, ArrowRight } from 'lucide-react';

export function BuildingsPage({ content }: { content: any }) {
  const buildingsGallery = content.buildingsGallery?.items || [
    { title: 'Residential', description: 'Villas & Houses.', category: 'Residential', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&auto=format&fit=crop&q=60' },
    { title: 'Commercial', description: 'Office buildings.', category: 'Commercial', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=60' },
    { title: 'Apartments', description: 'Multi-family complexes.', category: 'Apartments', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&auto=format&fit=crop&q=60' },
    { title: 'Institutions', description: 'Schools & Academies.', category: 'Institutions', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&auto=format&fit=crop&q=60' }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category?.toLowerCase()) {
      case 'residential': return <Home className="size-6 text-[#00A859]" />;
      case 'commercial': return <Briefcase className="size-6 text-[#00A859]" />;
      case 'apartments': return <Building className="size-6 text-[#00A859]" />;
      case 'institutions': return <GraduationCap className="size-6 text-[#00A859]" />;
      default: return <Building className="size-6 text-[#00A859]" />;
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 py-16 lg:py-24 overflow-hidden relative">
        <div className="container mx-auto px-4 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-xl relative z-10">
                 <div className="inline-flex items-center gap-2 bg-[#e6f3ee] text-[#00A859] px-4 py-2 rounded-full font-bold text-xs tracking-widest uppercase mb-6 border border-[#00A859]/20">
                    <Building className="size-4" /> BUILDINGS WE MAINTAIN
                 </div>
                 <h1 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#092a1d] mb-6 leading-[1.1]">
                    BUILDINGS WE MAINTAIN
                 </h1>
                 <p className="text-lg text-slate-600 leading-relaxed">
                    Comprehensive maintenance solutions for every type of property.
                 </p>
              </div>
              <div className="relative z-10 h-[400px] lg:h-[500px]">
                 <div className="absolute inset-0 bg-[#092a1d]/5 rounded-2xl transform rotate-3 scale-105"></div>
                 <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" alt="Commercial Buildings" className="w-full h-full object-cover rounded-2xl shadow-2xl relative z-10 transform -rotate-1" />
              </div>
           </div>
        </div>
      </div>

      {/* We Maintain. You Focus. */}
      <div className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
           <div className="text-center mb-16 relative">
              <div className="absolute left-0 top-1/2 w-full h-px bg-gray-200 -z-10"></div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#092a1d] bg-white inline-block px-6">
                 We Maintain. You Focus.
              </h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {buildingsGallery.map((item: any, idx: number) => (
                 <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col h-full">
                    <div className="h-48 w-full relative overflow-hidden">
                       <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                       <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md z-10 border border-gray-50">
                          {getCategoryIcon(item.category)}
                       </div>
                    </div>
                    <div className="pt-10 pb-8 px-6 text-center flex-1 flex flex-col">
                       <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                       <div className="w-8 h-1 bg-[#00A859] mx-auto mb-4 rounded-full"></div>
                       <p className="text-sm text-gray-500 mb-6 flex-1">{item.description}</p>
                       <a href="/contact" className="text-[#00A859] font-bold text-sm inline-flex items-center justify-center gap-1 hover:underline">
                          Learn More <ArrowRight className="size-4" />
                       </a>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </div>

      {/* Banner: Your Building, Our Responsibility */}
      <div className="bg-[#f4f7f6] py-20 overflow-hidden">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <div className="relative">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-[#092a1d] mb-6 relative inline-block">
                     Your Building, Our Responsibility.
                     <span className="absolute -bottom-3 left-0 w-24 h-1.5 bg-[#00A859] rounded-full"></span>
                  </h2>
                  <p className="text-lg text-gray-600 mt-8 leading-relaxed max-w-lg">
                     We ensure the safety, efficiency and longevity of your property with reliable maintenance and dedicated support.
                  </p>
               </div>
               <div className="relative h-[400px]">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=500&auto=format&fit=crop" className="absolute right-0 top-0 w-2/3 h-64 object-cover rounded-2xl shadow-xl z-10 border-4 border-white" alt="Building 1" />
                  <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&auto=format&fit=crop" className="absolute left-0 bottom-0 w-1/2 h-56 object-cover rounded-2xl shadow-lg z-20 border-4 border-white" alt="Building 2" />
                  <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&auto=format&fit=crop" className="absolute right-10 bottom-10 w-2/5 h-48 object-cover rounded-2xl shadow-md z-30 border-4 border-white" alt="Building 3" />
               </div>
            </div>
         </div>
      </div>

      {/* Features Bar */}
      <div className="bg-white border-y border-gray-100 py-12">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="flex items-start gap-4">
                  <div className="bg-[#e6f3ee] p-3 rounded-full shrink-0"><ShieldCheck className="size-6 text-[#00A859]" /></div>
                  <div>
                     <h4 className="font-bold text-gray-900 mb-1">Reliable Service</h4>
                     <p className="text-gray-500 text-sm">Quality maintenance you can trust.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-[#e6f3ee] p-3 rounded-full shrink-0"><Users className="size-6 text-[#00A859]" /></div>
                  <div>
                     <h4 className="font-bold text-gray-900 mb-1">Expert Team</h4>
                     <p className="text-gray-500 text-sm">Skilled professionals at your service.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-[#e6f3ee] p-3 rounded-full shrink-0"><Clock className="size-6 text-[#00A859]" /></div>
                  <div>
                     <h4 className="font-bold text-gray-900 mb-1">Timely Support</h4>
                     <p className="text-gray-500 text-sm">Quick response, anytime, anywhere.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-[#e6f3ee] p-3 rounded-full shrink-0"><Award className="size-6 text-[#00A859]" /></div>
                  <div>
                     <h4 className="font-bold text-gray-900 mb-1">Quality Assurance</h4>
                     <p className="text-gray-500 text-sm">High standards for lasting performance.</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Apps Download Banner */}
      <div className="bg-[#081E1A] py-16 border-b border-gray-800">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
               <div className="flex items-center gap-6 max-w-lg">
                  <Smartphone className="size-16 text-[#00A859] shrink-0" strokeWidth={1.5} />
                  <div>
                     <h3 className="text-2xl font-bold text-white mb-2">Urban Build Care App</h3>
                     <p className="text-gray-400 text-sm">Manage your AMC, raise requests and track updates - anytime, anywhere.</p>
                  </div>
               </div>
               <div className="flex flex-col items-center gap-3 shrink-0">
                  <span className="text-white font-bold text-sm uppercase tracking-wider">Download Now</span>
                  <div className="flex gap-3">
                     <button className="bg-black text-white px-5 py-2.5 rounded shadow-lg border border-gray-700 hover:bg-gray-900 transition-colors text-xs font-bold flex items-center gap-2">
                        Google Play
                     </button>
                     <button className="bg-black text-white px-5 py-2.5 rounded shadow-lg border border-gray-700 hover:bg-gray-900 transition-colors text-xs font-bold flex items-center gap-2">
                        App Store
                     </button>
                  </div>
               </div>
               <div className="flex items-center gap-4 bg-[#051411] p-6 rounded-2xl border border-gray-800 max-w-sm">
                  <HeadphonesIcon className="size-10 text-[#00A859] shrink-0" />
                  <p className="text-gray-300 text-sm font-semibold">Need Help? Our support team is always ready to assist you.</p>
               </div>
            </div>
         </div>
      </div>

    </div>
  );
}
