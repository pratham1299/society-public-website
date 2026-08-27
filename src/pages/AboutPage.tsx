import { Shield, UserCog, Award, Users, Handshake, Target, Eye, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="bg-white">
      {/* Banner */}
      <div className="bg-slate-100 py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-sm text-slate-500 mb-3 uppercase tracking-wider font-semibold">Home &gt; About Us</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#092a1d] mb-4">About The Urban Build Care</h1>
          <p className="text-xl text-[#00A859] max-w-2xl mx-auto font-bold mb-6">Reliable Care. Lasting Performance.</p>
          <div className="max-w-3xl mx-auto text-slate-600 text-lg leading-relaxed flex flex-col md:flex-row gap-6 text-left">
             <p className="flex-1">
               We are dedicated to providing top-tier facility management and AMC services. Our mission is to keep your building systems running smoothly, efficiently, and safely all year round.
             </p>
             <p className="flex-1">
               With years of expertise and a team of certified professionals, we take a proactive approach to maintenance, reducing downtime and extending the lifespan of your valuable assets.
             </p>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
           <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#092a1d]">Our Values</h2>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                { title: 'Our Commitment', icon: Shield, desc: 'Safety first.' },
                { title: 'Our Approach', icon: UserCog, desc: 'Proactive care.' },
                { title: 'Our Standards', icon: Award, desc: 'Highest quality.' },
                { title: 'Our Team', icon: Users, desc: 'Expert engineers.' },
                { title: 'Our Promise', icon: Handshake, desc: 'Absolute trust.' },
              ].map((val, idx) => (
                <div key={idx} className="bg-white border border-gray-100 shadow-sm hover:shadow-md p-6 rounded-2xl text-center flex flex-col items-center transition-all hover:-translate-y-1">
                   <div className="w-14 h-14 bg-[#e6f3ee] rounded-full flex items-center justify-center mb-4">
                      <val.icon className="size-6 text-[#00A859]" />
                   </div>
                   <h3 className="font-bold text-gray-900 mb-2">{val.title}</h3>
                   <p className="text-xs text-gray-500">{val.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-20 bg-[#f4f7f6]">
        <div className="container mx-auto px-4 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="rounded-2xl overflow-hidden shadow-xl h-[400px]">
                 <img src="https://images.unsplash.com/photo-1542036573-0fb62d3aef6b?q=80&w=2071&auto=format&fit=crop" alt="Engineers" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col gap-8">
                 <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex gap-6 items-start">
                    <div className="w-16 h-16 shrink-0 rounded-full border-2 border-[#00A859] flex items-center justify-center p-1">
                       <div className="w-full h-full bg-[#00A859] rounded-full flex items-center justify-center text-white">
                          <Target className="size-6" />
                       </div>
                    </div>
                    <div>
                       <h3 className="text-2xl font-extrabold text-[#092a1d] mb-3">Our Mission</h3>
                       <p className="text-gray-600 leading-relaxed">
                          To deliver exceptional, technology-driven maintenance solutions that maximize the efficiency, safety, and lifespan of buildings, ensuring total peace of mind for owners and occupants.
                       </p>
                    </div>
                 </div>
                 <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex gap-6 items-start">
                    <div className="w-16 h-16 shrink-0 rounded-full border-2 border-[#00A859] flex items-center justify-center p-1">
                       <div className="w-full h-full bg-[#00A859] rounded-full flex items-center justify-center text-white">
                          <Eye className="size-6" />
                       </div>
                    </div>
                    <div>
                       <h3 className="text-2xl font-extrabold text-[#092a1d] mb-3">Our Vision</h3>
                       <p className="text-gray-600 leading-relaxed">
                          To be the most trusted and innovative facility management partner globally, setting new industry standards in preventive maintenance and asset care.
                       </p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="bg-[#092a1d] py-16">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-6 text-white text-center md:text-left">
              <div className="hidden md:flex w-16 h-16 bg-[#00A859]/20 rounded-full items-center justify-center">
                 <Phone className="size-8 text-[#00A859]" />
              </div>
              <div>
                 <h2 className="text-3xl font-extrabold mb-2">Let's Take Care of Your Building.</h2>
                 <p className="text-gray-300 text-lg">Talk to our experts for a customized AMC solution for your property.</p>
              </div>
           </div>
           <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Link to="/contact" className="bg-[#00A859] hover:bg-[#008751] text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors">
                 Request AMC Proposal <ArrowRight className="size-5" />
              </Link>
              <a href="tel:+919876543210" className="bg-white hover:bg-gray-100 text-[#092a1d] px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors">
                 <Phone className="size-5" /> Call Now
              </a>
           </div>
        </div>
      </div>
    </div>
  );
}
