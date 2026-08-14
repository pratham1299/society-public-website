import { useState } from 'react';
import { DynamicIcon } from './DynamicIcon';
import { CheckCircle2, ChevronRight } from 'lucide-react';

interface FeaturesProps {
  features: any;
}

export function Features({ features }: FeaturesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const badge = features?.badge || 'OUR SERVICES & SOLUTIONS';
  const title = features?.title || 'Integrated Facility Management Services';
  const subtitle =
    features?.subtitle ||
    'We provide end-to-end technical, mechanical, electrical, soft services, and smart management for residential and commercial complexes.';
  
  const rawItems = features?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultServiceItems).filter((i: any) => i.enabled !== false);

  const categories = [
    { id: 'ALL', label: 'All Facility Services' },
    { id: 'TECH', label: 'Operations & Maintenance' },
    { id: 'SOFT', label: 'Building Soft Services' },
    { id: 'BUSINESS', label: 'Business & Tech Support' },
  ];

  const filteredItems = activeCategory === 'ALL'
    ? items
    : items.filter((item: any) => {
        if (activeCategory === 'TECH') return item.category === 'TECH' || !item.category;
        return item.category === activeCategory;
      });

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-[#070D1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {badge && (
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
              {badge}
            </span>
          )}
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {subtitle}
          </p>

          {/* Service Category Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                    : 'bg-[#1C2541] text-slate-300 hover:bg-[#232F54] border border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((feat: any, idx: number) => (
            <div
              key={feat.id || feat.title || idx}
              className="glow-card rounded-2xl p-6 flex flex-col justify-between group hover:-translate-y-1 transition-all border border-white/10 hover:border-emerald-500/40"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="size-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-700/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <DynamicIcon name={feat.icon || 'Wrench'} className="size-6" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-400 uppercase tracking-wider">
                    {feat.category || 'TECHNICAL'}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {feat.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {feat.description}
                </p>

                {feat.details && Array.isArray(feat.details) && (
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                    {feat.details.map((detail: string, i: number) => (
                      <li key={i} className="text-xs text-slate-400 flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-400 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
                <span>Learn Details & SLA</span>
                <ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Fallback Default Services matching Enviro Facility Management website template
const defaultServiceItems = [
  {
    id: 'feat-elec',
    title: 'Electrical System Maintenance',
    description: 'Thorough inspection, meticulous installation, and proactive repair of electrical motors, power tools, commercial gear, and powerhouse equipment by trained engineers.',
    icon: 'Zap',
    category: 'TECH',
    details: ['Electrical Motor & Panel Maintenance', 'Powerhouse & Commercial Gear Inspection', '24/7 Shift Engineers On Site'],
    enabled: true,
  },
  {
    id: 'feat-fire',
    title: 'Fire Safety & Protection Systems',
    description: 'Premier testing and inspection of fire protection systems, ably supported by site fire tenders, hydrants, smoke detectors, and trained site fire response teams.',
    icon: 'Flame',
    category: 'TECH',
    details: ['Fire Tender & Site Fire Teams', 'Hydrant & Sprinkler Audits', 'OEM Compliance & Certification'],
    enabled: true,
  },
  {
    id: 'feat-[#lifts]',
    title: 'Lifts & Elevators Management',
    description: 'Freight lift services, passenger elevator installations, routine preventive maintenance, and emergency rescue ties with major OEMs.',
    icon: 'ArrowUpUp',
    category: 'TECH',
    details: ['OEM Elevator Maintenance Tie-ups', 'Freight & Goods Lift Care', 'Emergency Rescue Systems'],
    enabled: true,
  },
  {
    id: 'feat-hvac',
    title: 'HVAC Heating & Air Conditioning',
    description: 'Comprehensive installation, maintenance, repair, and energy optimization for centralized chiller plants, split units, and ventilation fans.',
    icon: 'Wind',
    category: 'TECH',
    details: ['Chiller Plant & Air Handling Units', 'Energy Optimization Audits', 'Filter & Duct Sanitization'],
    enabled: true,
  },
  {
    id: 'feat-dg',
    title: 'DG Operations & Maintenance',
    description: 'Diesel generator operational running, preventive maintenance, load testing, and OEM spare replacement management to guarantee uninterrupted power.',
    icon: 'BatteryCharging',
    category: 'TECH',
    details: ['Fuel & Load Monitoring', 'OEM Direct Liaison', 'Automatic Mains Failure (AMF) Logic'],
    enabled: true,
  },
  {
    id: 'feat-cctv',
    title: 'CCTV & Security Surveillance',
    description: 'Location mapping, identifying blind spots, perimeter surveillance, and in-house camera maintenance ensuring total site security.',
    icon: 'Camera',
    category: 'TECH',
    details: ['Perimeter & Blind Spot Mapping', 'DVR/NVR Storage Optimization', '24/7 Security Desk Feed Integration'],
    enabled: true,
  },
  {
    id: 'feat-barrier',
    title: 'Gate Barrier & Access Control',
    description: 'Automatic boom barriers, RFID reader tags, biometric access control, and visitor entry automation at competitive pricing.',
    icon: 'ShieldCheck',
    category: 'TECH',
    details: ['Boom Barrier Automation', 'Biometric & Proximity Access', 'FastTag & Visitor RFID Scanning'],
    enabled: true,
  },
  {
    id: 'feat-plumb',
    title: 'Sanitary & Plumbing Services',
    description: 'Maintainability parameters for sanitary networks, hydro-pneumatic pumping, water tank cleaning, and leak detection.',
    icon: 'Droplets',
    category: 'TECH',
    details: ['Hydro-pneumatic Pump Systems', 'Overhead Tank Cleaning', 'Drainage & Effluent Pipe Care'],
    enabled: true,
  },
  {
    id: 'feat-[#park]',
    title: 'Parking Management Solutions',
    description: 'Comprehensive parking planning, self-ticketing, enforcement, equipment, line painting, and garage maintenance.',
    icon: 'Car',
    category: 'BUSINESS',
    details: ['Enforcement & Line Painting', 'Space Letting & Equipment', 'Valet & Visitor Slot Routing'],
    enabled: true,
  },
];
