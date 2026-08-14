import { ArrowRight, Sparkles, PhoneCall, QrCode, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  hero: any;
}

export function Hero({ hero }: HeroProps) {
  const badge = hero?.badge || '🏢 Integrated Facility Management & Smart Society OS';
  const title = hero?.title || 'Integrated Facility & Smart Society Management Services';
  const subtitle =
    hero?.subtitle ||
    'As an Integrated Facility Management Platform, we provide end-to-end services that traverse geographic and demographic boundaries, bringing together a centralized, quality-efficient and cost-effective approach to the management of residential and commercial spaces.';
  const primaryCtaText = hero?.primaryCtaText || 'Request Live Demo';
  const primaryCtaLink = hero?.primaryCtaLink || '#contact';
  const secondaryCtaText = hero?.secondaryCtaText || 'Explore Services';
  const secondaryCtaLink = hero?.secondaryCtaLink || '#features';
  const heroImage =
    hero?.heroImage ||
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&h=675&q=80';
  const heroImageAlt = hero?.heroImageAlt || 'Integrated Facility & Society Operations Center';

  return (
    <section className="relative pt-36 pb-20 md:pt-48 md:pb-28 overflow-hidden">
      {/* Ambient Radial Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-sky-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Badge */}
        {badge && (
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 shadow-sm backdrop-blur-md mb-8">
            <Sparkles className="size-3.5 text-emerald-400" />
            <span>{badge}</span>
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-5xl mx-auto leading-[1.12]">
          {title.includes('Facility') ? (
            <>
              Integrated <span className="facility-gradient-text">Facility & Smart Society</span> Management
            </>
          ) : (
            title
          )}
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
          {subtitle}
        </p>

        {/* Action CTAs & Highlights */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={primaryCtaLink}
            className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-sm sm:text-base font-bold text-white px-8 py-4 rounded-xl shadow-[0_0_35px_rgba(16,185,129,0.4)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            {primaryCtaText}
            <ArrowRight className="size-5" />
          </a>
          <a
            href={secondaryCtaLink}
            className="w-full sm:w-auto text-sm sm:text-base font-semibold text-slate-200 bg-[#1C2541]/80 border border-white/10 hover:border-emerald-500/40 hover:bg-[#232F54] px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {secondaryCtaText}
          </a>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-400">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="size-4" /> 24/7 Client Service Cell (CSC)
          </span>
          <span className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="size-4" /> 99.4% Maintenance SLA Compliance
          </span>
          <span className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="size-4" /> Automated Dispatch & SLA Escalation
          </span>
        </div>

        {/* Feature Cards Grid & App Download Quick Highlight */}
        <div className="mt-14 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Card 1: Client Service Cell */}
          <div className="glow-card p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="size-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <PhoneCall className="size-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">24/7 Client Service Cell</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Single-point hotline for instant maintenance dispatch, emergency response, and resident service tickets.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-400">CSC Call Center:</span>
              <strong className="text-emerald-400">0806 9191 910</strong>
            </div>
          </div>

          {/* Card 2: Super App Download */}
          <div className="glow-card p-6 rounded-2xl flex flex-col justify-between border-emerald-500/30">
            <div>
              <div className="size-10 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-4">
                <QrCode className="size-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Enviro Super App</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Scan QR code or download on iOS & Android to raise tickets, track progress, and view updates on the go.
              </p>
            </div>
            <a href="#app-download" className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-emerald-400 hover:text-emerald-300 font-bold">
              <span>Scan QR / Download App</span>
              <ArrowRight className="size-3.5" />
            </a>
          </div>

          {/* Card 3: Multi-tenant Security */}
          <div className="glow-card p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="size-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-4">
                <ShieldCheck className="size-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Centralized Quality & SLA</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Real-time tracking of device maintenance, lifts, HVAC, electrical, plumbing, and gate security.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-400">SLA Rating:</span>
              <strong className="text-sky-400">4.9 / 5.0 Rating</strong>
            </div>
          </div>
        </div>

        {/* Hero Image Showcase */}
        <div className="mt-16 relative max-w-5xl mx-auto">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-sky-600 rounded-3xl blur-xl opacity-25"></div>
          <div className="relative rounded-2xl border border-white/15 bg-[#0F172A] p-2 sm:p-3 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#070D1E]/90 rounded-t-xl text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-full bg-red-500/80" />
                <div className="size-3 rounded-full bg-amber-500/80" />
                <div className="size-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-emerald-400 font-semibold">https://society-facility.enviroindia.in/operations</span>
              <span className="text-slate-500 hidden sm:inline">Vite + React 19</span>
            </div>
            <img
              src={heroImage}
              alt={heroImageAlt}
              className="w-full h-[400px] sm:h-[500px] object-cover rounded-b-xl border border-white/5"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
