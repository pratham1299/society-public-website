import { useState } from 'react';
import { QrCode, Smartphone, Download, CheckCircle2, Phone, Sparkles } from 'lucide-react';

interface ProductShowcaseProps {
  productShowcase: any;
}

export function ProductShowcase({ productShowcase }: ProductShowcaseProps) {
  const title = productShowcase?.title || 'Enviro Super App & Platform Showcase';
  const subtitle =
    productShowcase?.subtitle ||
    'Track action taken on your request, connect with Client Service Cell, and manage facilities on the go.';
  const rawItems = productShowcase?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultShowcaseItems).filter((i: any) => i.enabled !== false);

  const categories = Array.from(new Set(items.map((i: any) => i.category).filter(Boolean)));
  const [selectedCat, setSelectedCat] = useState<string>('ALL');

  const filtered = selectedCat === 'ALL' ? items : items.filter((i: any) => i.category === selectedCat);

  return (
    <section id="showcase" className="py-24 bg-[#0B132B] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Super App Download Banner (Enviro Template Feature) */}
        <div id="app-download" className="glow-card rounded-3xl p-8 lg:p-12 border border-emerald-500/40 mb-20 relative overflow-hidden bg-gradient-to-r from-[#1C2541] via-[#0F172A] to-[#070D1E]">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-4">
                <Sparkles className="size-4 text-emerald-400" />
                <span>AVAILABLE ON IOS & ANDROID</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Scan the QR Code to download <span className="facility-gradient-text">Enviro Super App</span>
              </h2>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                Empower your residents and facility managers with a unified mobile app. Access instant service requests, track live action, and contact Client Service Cell with a click.
              </p>

              <ul className="mt-6 space-y-2.5">
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="size-4 text-emerald-400 shrink-0" />
                  <span>Keep track of real-time action taken on your complaint/request.</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="size-4 text-emerald-400 shrink-0" />
                  <span>Reach out to our <strong>Client Service Cell (CSC)</strong> with just a click of a button.</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="size-4 text-emerald-400 shrink-0" />
                  <span>Get insights into the latest happenings & society notices at Enviro.</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="size-4 text-emerald-400 shrink-0" />
                  <span>Check important service partner information on the go.</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="bg-emerald-600 hover:bg-emerald-500 text-xs sm:text-sm font-bold text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2"
                >
                  <Download className="size-4" />
                  Get Download Link
                </a>
                <a
                  href="tel:08069191910"
                  className="bg-[#1C2541] border border-white/10 hover:border-emerald-500/40 text-xs sm:text-sm font-semibold text-slate-200 px-5 py-3 rounded-xl flex items-center gap-2"
                >
                  <Phone className="size-4 text-emerald-400" />
                  CSC: 0806 9191 910
                </a>
              </div>
            </div>

            {/* Right QR Box */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="bg-white p-5 rounded-2xl shadow-2xl border-4 border-emerald-500/40 text-center max-w-xs">
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 flex flex-col items-center justify-center">
                  <QrCode className="size-40 text-slate-900" />
                  <span className="text-[10px] font-mono font-bold text-slate-600 mt-2 uppercase tracking-widest">
                    Scan with Mobile Camera
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-center gap-2 text-xs font-bold text-slate-800">
                  <Smartphone className="size-4 text-emerald-600" />
                  <span>Enviro Super App v2.4</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* UI Screenshots Gallery */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
            Platform Screenshots
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {subtitle}
          </p>
        </div>

        {/* Category Filters */}
        {categories.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setSelectedCat('ALL')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCat === 'ALL'
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-[#1C2541] text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              All Screenshots
            </button>
            {categories.map((cat: any) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-emerald-500 text-white shadow-md'
                    : 'bg-[#1C2541] text-slate-300 border border-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((item: any, idx: number) => (
            <div
              key={item.id || idx}
              className="glow-card group rounded-2xl p-4 border border-white/10 overflow-hidden transition-all hover:border-emerald-500/50"
            >
              <div className="relative rounded-xl overflow-hidden aspect-video bg-[#070D1E]">
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt || item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.category && (
                  <span className="absolute top-3 right-3 bg-[#070D1E]/90 backdrop-blur-md text-emerald-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                    {item.category}
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-1 text-xs sm:text-sm text-slate-300 line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultShowcaseItems = [
  {
    id: 'show-1',
    title: 'Operations & Maintenance Control Center',
    description: 'Real-time monitoring of electrical, HVAC, lift status, and complaint SLA counters.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&h=562&q=80',
    imageAlt: 'Admin Control Center View',
    category: 'Facility Operations',
    enabled: true,
  },
  {
    id: 'show-2',
    title: 'Client Service Cell Dispatch Desk',
    description: 'Interactive ticket allocation view with SLA deadlines and field coordinator workloads.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&h=562&q=80',
    imageAlt: 'Complaint Lifecycle View',
    category: 'CSC Dispatch',
    enabled: true,
  },
  {
    id: 'show-3',
    title: 'Workforce & Field Coordinators Roster',
    description: 'Specialized workforce dispatch tree showing electricians, plumbers, and fire safety officers.',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&h=562&q=80',
    imageAlt: 'Workforce Dispatch View',
    category: 'Field Workforce',
    enabled: true,
  },
  {
    id: 'show-4',
    title: 'Enviro Resident Mobile Experience',
    description: 'Mobile interface for quick ticketing, WhatsApp connection, and live rating feedback.',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&h=562&q=80',
    imageAlt: 'Resident Mobile Interface View',
    category: 'Mobile App',
    enabled: true,
  },
];
