import { Smartphone, PhoneCall, Smile, Users, Handshake, HeadphonesIcon } from 'lucide-react';

interface ProductShowcaseProps {
  showcase: any;
}

export function ProductShowcase({ showcase }: ProductShowcaseProps) {
  if (!showcase) return null;

  return (
    <>
      {/* Dark Feature Highlights Bar */}
      <section className="bg-[#092a1d] py-12">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="flex items-start gap-4">
                  <div className="bg-[#00A859]/20 p-3 rounded-full shrink-0">
                     <Smile className="size-6 text-[#00A859]" />
                  </div>
                  <div>
                     <h4 className="text-white font-bold mb-1">Quick Response</h4>
                     <p className="text-gray-400 text-sm">We respond fast and resolve smarter.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-[#00A859]/20 p-3 rounded-full shrink-0">
                     <Users className="size-6 text-[#00A859]" />
                  </div>
                  <div>
                     <h4 className="text-white font-bold mb-1">Expert Engineers</h4>
                     <p className="text-gray-400 text-sm">Trained professionals for every service.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-[#00A859]/20 p-3 rounded-full shrink-0">
                     <Handshake className="size-6 text-[#00A859]" />
                  </div>
                  <div>
                     <h4 className="text-white font-bold mb-1">98% Client Retention</h4>
                     <p className="text-gray-400 text-sm">Building trust through reliability.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-[#00A859]/20 p-3 rounded-full shrink-0">
                     <HeadphonesIcon className="size-6 text-[#00A859]" />
                  </div>
                  <div>
                     <h4 className="text-white font-bold mb-1">Smart Resolution</h4>
                     <p className="text-gray-400 text-sm">Effective solutions for long-term performance.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* App Promotion & Support */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Side: App Promos */}
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
               <div className="w-full max-w-[250px] shrink-0">
                 <img 
                   src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&auto=format&fit=crop&q=60" 
                   alt="App interface" 
                   className="w-full h-auto rounded-3xl shadow-2xl border-4 border-gray-100 object-cover aspect-[9/19]"
                 />
               </div>
               <div className="flex flex-col justify-center">
                 <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                   Your Building, Always In Your Hands.
                 </h2>
                 <p className="text-gray-600 mb-8 leading-relaxed">
                   Raise requests, track status, access documents and stay updated – anytime, anywhere.
                 </p>
                 <div className="flex flex-wrap gap-4">
                    <button className="bg-black text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-800 transition-colors">
                       <Smartphone className="size-5" /> Google Play
                    </button>
                    <button className="bg-black text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-800 transition-colors">
                       <Smartphone className="size-5" /> App Store
                    </button>
                 </div>
               </div>
            </div>

            {/* Right Side: Immediate Assistance */}
            <div className="bg-[#092a1d] rounded-2xl p-10 lg:p-14 text-center lg:text-left flex flex-col justify-center shadow-xl">
               <div className="w-16 h-16 bg-[#00A859]/20 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6">
                  <PhoneCall className="size-8 text-[#00A859]" />
               </div>
               <h3 className="text-3xl font-extrabold text-white mb-4">Need Immediate Assistance?</h3>
               <p className="text-gray-300 text-lg mb-8">
                 Our support team is here to help you.
               </p>
               <a 
                 href="tel:+919876543210"
                 className="inline-flex items-center justify-center gap-2 bg-white text-[#092a1d] hover:bg-gray-100 font-bold px-8 py-4 rounded-lg transition-colors mx-auto lg:mx-0"
               >
                 <PhoneCall className="size-5" />
                 Call Now
               </a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
