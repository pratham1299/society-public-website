import { Users, Search, Calendar, PenTool, Activity, ShieldCheck } from 'lucide-react';

export function ApproachPage({ content }: { content: any }) {
  const steps = content.howItWorks?.steps || [
    { title: 'Understand', description: 'We understand your building, its usage, age, critical systems and specific challenges.', icon: 'Users' },
    { title: 'Assess', description: 'Our experts inspect and evaluate the condition of key systems to identify risks and scope.', icon: 'Search' },
    { title: 'Plan', description: 'We create a customized AMC plan based on your building\'s needs, compliance and budget.', icon: 'Calendar' },
    { title: 'Prevent & Maintain', description: 'Our team carries out scheduled preventive maintenance and timely corrective actions.', icon: 'Tool' },
    { title: 'Monitor & Report', description: 'We track maintenance activities, monitor performance and share clear, transparent reports.', icon: 'Activity' }
  ];

  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Users className="size-6 text-white" />;
      case 1: return <Search className="size-6 text-white" />;
      case 2: return <Calendar className="size-6 text-white" />;
      case 3: return <PenTool className="size-6 text-white" />;
      case 4: return <Activity className="size-6 text-white" />;
      default: return <Users className="size-6 text-white" />;
    }
  };

  const images = [
    'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=500&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=500&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60'
  ];

  return (
    <div className="bg-white">
      {/* Banner */}
      <div className="bg-slate-100 py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-sm text-slate-500 mb-3 uppercase tracking-wider font-semibold">Home &gt; Our Approach</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#092a1d] mb-4">Our Approach</h1>
          <p className="text-xl text-[#00A859] max-w-2xl mx-auto font-bold mb-6">A systematic way to care for your building.</p>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Our proven approach ensures your building receives the right care at the right time, every time.
          </p>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#092a1d] mb-4">How We Work</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">A proven 5-step methodology that guarantees operational excellence and extends asset life.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2"></div>

          <div className="space-y-16 lg:space-y-24">
            {steps.map((step: any, idx: number) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                  
                  {/* Content Side */}
                  <div className={`flex-1 w-full lg:w-1/2 ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                     <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className={`flex items-center gap-4 mb-4 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                           <div className="w-12 h-12 rounded-full bg-[#00A859] flex items-center justify-center shrink-0 shadow-lg border-4 border-white">
                              {getIcon(idx)}
                           </div>
                           <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                        </div>
                        <p className="text-gray-600 leading-relaxed text-lg">{step.description}</p>
                     </div>
                  </div>

                  {/* Center Marker */}
                  <div className="hidden lg:flex flex-col items-center justify-center relative z-10 w-16 shrink-0">
                     <div className="w-14 h-14 bg-white border-4 border-[#092a1d] rounded-full flex items-center justify-center text-[#092a1d] font-bold text-lg shadow-sm">
                        0{idx + 1}
                     </div>
                  </div>

                  {/* Image Side */}
                  <div className="flex-1 w-full lg:w-1/2">
                     <div className="rounded-2xl overflow-hidden shadow-lg h-64 lg:h-80 w-full relative group">
                        <img src={images[idx]} alt={step.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-[#092a1d]/10"></div>
                     </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Key Highlight Bar */}
      <div className="container mx-auto px-4 lg:px-8 mb-20">
         <div className="bg-[#e6f3ee] border border-[#00A859]/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left shadow-sm">
            <div className="w-16 h-16 bg-[#00A859] rounded-full flex items-center justify-center shrink-0 shadow-lg">
               <ShieldCheck className="size-8 text-white" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-[#092a1d] max-w-3xl leading-relaxed">
               Our approach is preventive, systematic and transparent — helping extend asset life, reduce downtime and maintain building performance.
            </h3>
         </div>
      </div>

    </div>
  );
}
