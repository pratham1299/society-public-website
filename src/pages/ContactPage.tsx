import { MapPin, Mail, Phone, ChevronDown, MessageCircle } from 'lucide-react';

export function ContactPage({ content }: { content: any }) {
  const contact = content.contact || {};
  const faqs = content.faq?.items || [
    { question: 'What services does The Urban Build Care offer?', answer: 'We offer comprehensive AMC for Electrical, HVAC, Plumbing, Fire Safety, and more.' },
    { question: 'How can I request a service or raise a complaint?', answer: 'You can use our mobile app or contact our 24/7 support line.' },
    { question: 'Do you provide AMC for residential buildings?', answer: 'Yes, we cover residential, commercial, apartments, and institutions.' },
    { question: 'How do I get an AMC proposal for my building?', answer: 'Fill out the form on our Contact Us page and our team will get back to you.' }
  ];

  return (
    <div className="bg-white">
      {/* Dark Hero Section */}
      <div className="bg-[#092a1d] pt-16 pb-32 lg:pt-20 lg:pb-40 text-center px-4 relative z-0">
         <p className="text-sm text-gray-400 font-semibold mb-6">Home &gt; Contact Us</p>
         <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">We're Here To Help You</h1>
         <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Have a question, need support, or want to know more about our AMC services? Reach out to us — we'd love to hear from you.
         </p>
      </div>

      {/* Info Cards (Overlapping) */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 -mt-24 mb-16">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 text-center flex flex-col items-center">
               <div className="w-16 h-16 bg-[#e6f3ee] rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#00A859]/20">
                  <MapPin className="size-8 text-[#00A859]" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-3">Office Address</h3>
               <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">{contact.address || '123, Business Park, Jaipur, Rajasthan - 302001, India'}</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 text-center flex flex-col items-center">
               <div className="w-16 h-16 bg-[#e6f3ee] rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#00A859]/20">
                  <Mail className="size-8 text-[#00A859]" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-3">Email Us</h3>
               <p className="text-gray-500 text-sm leading-relaxed mb-2">Drop us an email for queries.</p>
               <a href={`mailto:${contact.email || 'info@theurbanbuildcare.in'}`} className="font-bold text-[#00A859]">{contact.email || 'info@theurbanbuildcare.in'}</a>
            </div>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 text-center flex flex-col items-center">
               <div className="w-16 h-16 bg-[#e6f3ee] rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#00A859]/20">
                  <Phone className="size-8 text-[#00A859]" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-3">Call Us</h3>
               <p className="text-gray-500 text-sm leading-relaxed mb-2">We are available 24/7.</p>
               <a href={`tel:${contact.phone || '+91 98765 43210'}`} className="font-bold text-[#00A859]">{contact.phone || '+91 98765 43210'}</a>
            </div>
         </div>
      </div>

      {/* Main Content: Form & FAQ */}
      <div className="container mx-auto px-4 lg:px-8 py-12 mb-16">
         <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Column: Form */}
            <div className="lg:w-1/2">
               <h2 className="text-3xl font-extrabold text-[#092a1d] mb-4 relative inline-block">
                  Request AMC Proposal
                  <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#00A859]"></span>
               </h2>
               <p className="text-gray-500 mb-8 mt-6">Fill out the form below and our team will get back to you with a customized AMC proposal for your building.</p>
               
               <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                        <input type="text" placeholder="Enter your full name" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859] focus:ring-1 focus:ring-[#00A859]" />
                     </div>
                     <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Company/Society Name</label>
                        <input type="text" placeholder="Enter company name" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859]" />
                     </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                        <input type="email" placeholder="Enter your email" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859]" />
                     </div>
                     <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                        <input type="tel" placeholder="Enter phone number" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859]" />
                     </div>
                  </div>
                  <div>
                     <label className="block text-sm font-semibold text-gray-700 mb-2">Building Type *</label>
                     <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859] appearance-none text-gray-500">
                        <option value="">Select Building Type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="apartments">Apartments</option>
                        <option value="institutions">Institutions</option>
                     </select>
                  </div>
                  <div>
                     <label className="block text-sm font-semibold text-gray-700 mb-2">Message/Requirements</label>
                     <textarea rows={4} placeholder="Write your requirements" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A859] resize-none"></textarea>
                  </div>
                  <button type="button" className="bg-[#092a1d] hover:bg-[#00A859] text-white font-bold py-4 px-8 rounded-lg transition-colors shadow-lg border border-[#092a1d] hover:border-[#00A859]">
                     Submit Request
                  </button>
               </form>
            </div>

            {/* Right Column: FAQ & WhatsApp */}
            <div className="lg:w-1/2 flex flex-col justify-between">
               <div>
                  <h2 className="text-3xl font-extrabold text-[#092a1d] mb-4 relative inline-block">
                     Frequently Asked Questions
                     <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#00A859]"></span>
                  </h2>
                  <p className="text-gray-500 mb-8 mt-6">Find quick answers to common questions.</p>
                  
                  <div className="space-y-4 mb-12">
                     {faqs.map((faq: any, idx: number) => (
                        <div key={idx} className="bg-[#f4f7f6] rounded-xl overflow-hidden border border-gray-200 group cursor-pointer">
                           <div className="flex items-center justify-between p-5">
                              <h4 className="font-bold text-gray-900 group-hover:text-[#00A859] transition-colors pr-4">{faq.question}</h4>
                              <ChevronDown className="size-5 text-gray-400 shrink-0 group-hover:text-[#00A859]" />
                           </div>
                           <div className="px-5 pb-5 pt-0 hidden group-hover:block">
                              <div className="h-px bg-gray-200 w-full mb-4"></div>
                              <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="bg-[#00A859] rounded-2xl p-8 text-center shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 border-4 border-[#00A859]/50">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  <div className="relative z-10 text-left">
                     <h3 className="text-2xl font-bold text-white mb-2">Prefer to text?</h3>
                     <p className="text-green-100 text-sm max-w-[200px]">Get instant replies and fast support via WhatsApp.</p>
                  </div>
                  <a href="#" className="relative z-10 shrink-0 bg-white hover:bg-gray-50 text-[#00A859] px-6 py-3 rounded-lg font-bold flex items-center gap-2 shadow-sm transition-colors">
                     <MessageCircle className="size-5" /> Chat on WhatsApp
                  </a>
               </div>
            </div>
         </div>
      </div>

      {/* Full Width Map */}
      <div className="w-full h-[400px] bg-slate-200 grayscale hover:grayscale-0 transition-all duration-700">
         <iframe 
            src={contact.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113911.39343719813!2d75.71182281699924!3d26.885141695277712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1714470921000!5m2!1sen!2sin"} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location"
         ></iframe>
      </div>
    </div>
  );
}
