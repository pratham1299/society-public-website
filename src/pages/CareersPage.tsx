import { Zap, Thermometer, Droplet, ShieldCheck, Building, ArrowRight, TrendingUp, Users, BookOpen, Heart, MessageCircle } from 'lucide-react';

export function CareersPage() {
  const jobs = [
    { title: 'Electrical Engineer', icon: Zap, type: 'Full Time', location: 'Jaipur', desc: 'Manage electrical systems, preventive maintenance and ensure safety compliance.' },
    { title: 'HVAC Technician', icon: Thermometer, type: 'Full Time', location: 'Jaipur', desc: 'Handle installation, maintenance and repair of HVAC systems for optimal performance.' },
    { title: 'Plumbing Supervisor', icon: Droplet, type: 'Full Time', location: 'Jaipur', desc: 'Supervise plumbing systems, leak checks and ensure efficient water management.' },
    { title: 'Fire & Safety Officer', icon: ShieldCheck, type: 'Full Time', location: 'Jaipur', desc: 'Ensure fire safety compliance, conduct inspections and safety training.' },
    { title: 'Civil Maintenance Engineer', icon: Building, type: 'Full Time', location: 'Jaipur', desc: 'Manage civil maintenance, repairs and building infrastructure upkeep.' },
  ];

  const benefits = [
    { title: 'Growth Opportunities', icon: TrendingUp, desc: 'Learn, grow and advance your career.' },
    { title: 'Great Work Culture', icon: Users, desc: 'Collaborative, inclusive and supportive team.' },
    { title: 'Training & Development', icon: BookOpen, desc: 'Continuous learning to help you excel.' },
    { title: 'Job Security', icon: ShieldCheck, desc: 'Be a part of a stable and growing organization.' },
    { title: 'Work-Life Balance', icon: Heart, desc: 'We value your time and well-being.' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-[#f4f7f6] pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="container mx-auto px-4 lg:px-8">
           <p className="text-sm text-slate-500 mb-6 font-semibold">Home &gt; Careers</p>
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                 <h1 className="text-4xl md:text-5xl font-extrabold text-[#092a1d] mb-4 leading-tight">
                    Build Your Career With Us
                 </h1>
                 <h2 className="text-xl font-bold text-gray-700 mb-6">
                    Join a team that values people, growth and excellence.
                 </h2>
                 <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
                    At The Urban Build Care, we believe our people are our greatest strength. We offer a collaborative environment, opportunities to grow and the chance to make a real impact.
                 </p>
              </div>
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-[400px] border-8 border-white relative">
                 <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&auto=format&fit=crop" alt="Team working" className="w-full h-full object-cover" />
                 {/* Icon overlay graphic similar to the vector illustration description */}
                 <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-4 rounded-xl shadow flex gap-4">
                    <Zap className="size-6 text-[#00A859]" />
                    <Thermometer className="size-6 text-[#00A859]" />
                    <Building className="size-6 text-[#00A859]" />
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="py-20 bg-white">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-16">
               
               {/* Left Column: Current Openings */}
               <div className="lg:w-3/5">
                  <h3 className="text-2xl font-bold text-[#092a1d] mb-8 relative inline-block">
                     Current Openings
                     <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#00A859]"></span>
                  </h3>
                  
                  <div className="space-y-6">
                     {jobs.map((job, idx) => (
                        <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start sm:items-center gap-6 group cursor-pointer">
                           <div className="w-16 h-16 bg-[#e6f3ee] rounded-full flex items-center justify-center shrink-0 group-hover:bg-[#00A859] transition-colors">
                              <job.icon className="size-8 text-[#00A859] group-hover:text-white transition-colors" />
                           </div>
                           <div className="flex-1">
                              <h4 className="text-lg font-bold text-gray-900 mb-1">{job.title}</h4>
                              <p className="text-sm font-semibold text-[#00A859] mb-2">{job.type} &bull; {job.location}</p>
                              <p className="text-gray-500 text-sm">{job.desc}</p>
                           </div>
                           <div className="hidden sm:block shrink-0">
                              <ArrowRight className="size-6 text-gray-300 group-hover:text-[#00A859] transition-colors" />
                           </div>
                        </div>
                     ))}
                  </div>

                  <button className="mt-8 text-[#00A859] font-bold border-2 border-[#00A859] px-6 py-3 rounded-lg hover:bg-[#00A859] hover:text-white transition-colors flex items-center gap-2">
                     View All Openings <ArrowRight className="size-4" />
                  </button>
               </div>

               {/* Right Column: Application Form */}
               <div className="lg:w-2/5">
                  <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.08)] sticky top-32">
                     <h3 className="text-2xl font-bold text-[#092a1d] mb-8 relative inline-block">
                        Send Us Your Details
                        <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#00A859]"></span>
                     </h3>

                     <form className="space-y-5">
                        <div>
                           <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
                           <input type="text" placeholder="Enter your full name" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859] focus:ring-1 focus:ring-[#00A859]" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
                              <input type="email" placeholder="Enter your email" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859]" />
                           </div>
                           <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number *</label>
                              <input type="tel" placeholder="Enter phone number" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859]" />
                           </div>
                        </div>
                        <div>
                           <label className="block text-sm font-semibold text-gray-700 mb-1">Position Interested In *</label>
                           <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859] appearance-none text-gray-500">
                              <option value="">Select Position</option>
                              {jobs.map((job, idx) => <option key={idx} value={job.title}>{job.title}</option>)}
                           </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Years of Experience *</label>
                              <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859] text-gray-500">
                                 <option value="">Select Experience</option>
                                 <option value="0-2">0 - 2 Years</option>
                                 <option value="3-5">3 - 5 Years</option>
                                 <option value="5+">5+ Years</option>
                              </select>
                           </div>
                           <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-1">Current Location *</label>
                              <input type="text" placeholder="Enter location" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859]" />
                           </div>
                        </div>
                        <div>
                           <label className="block text-sm font-semibold text-gray-700 mb-1">Message (Optional)</label>
                           <textarea rows={3} placeholder="Write a message" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859] resize-none"></textarea>
                        </div>
                        <button type="button" className="w-full bg-[#00A859] hover:bg-[#008751] text-white font-bold py-4 rounded-lg transition-colors">
                           Submit Application
                        </button>
                     </form>

                     <div className="mt-6 flex items-center justify-center gap-4">
                        <div className="h-px bg-gray-200 flex-1"></div>
                        <span className="text-xs text-gray-400 font-bold uppercase">OR</span>
                        <div className="h-px bg-gray-200 flex-1"></div>
                     </div>

                     <div className="mt-6 text-center">
                        <p className="text-sm font-semibold text-gray-600 mb-3">Connect with WhatsApp</p>
                        <a href="#" className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 rounded-lg transition-colors">
                           <MessageCircle className="size-5" /> Chat on WhatsApp
                        </a>
                     </div>
                  </div>
               </div>

            </div>
         </div>
      </div>

      {/* Why Work With Us? */}
      <div className="bg-[#f4f7f6] py-20 border-t border-gray-200">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16 relative">
               <div className="absolute left-0 top-1/2 w-full h-px bg-gray-300 -z-10"></div>
               <h3 className="text-3xl font-extrabold text-[#092a1d] bg-[#f4f7f6] inline-block px-6">
                  Why Work With Us?
               </h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
               {benefits.map((benefit, idx) => (
                  <div key={idx} className="text-center">
                     <div className="w-16 h-16 bg-white shadow-sm border border-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 transform rotate-3 hover:rotate-0 transition-transform">
                        <benefit.icon className="size-8 text-[#00A859]" />
                     </div>
                     <h4 className="font-bold text-gray-900 mb-2">{benefit.title}</h4>
                     <p className="text-xs text-gray-500 leading-relaxed px-2">{benefit.desc}</p>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
