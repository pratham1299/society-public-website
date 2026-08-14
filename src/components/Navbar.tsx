import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Shield, Phone, MessageSquare, Smartphone, LogIn, Sparkles } from 'lucide-react';

interface NavbarProps {
  general: any;
  header: any;
}

export function Navbar({ general, header }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoUrl = header?.logo || general?.logo;
  const siteName = general?.siteName || 'Enviro SocietyOS';
  const navItems = (header?.navItems || []).filter((item: any) => item.enabled !== false);
  const ctaText = header?.ctaText || 'Request Live Demo';
  const ctaLink = header?.ctaLink || '#contact';

  const ADMIN_PANEL_URL = import.meta.env.VITE_ADMIN_PANEL_URL || 'http://localhost:5174';
  const cscPhone = general?.supportPhone || '0806 9191 910';
  const whatsappNum = '+91 88000 09776';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Client Service Cell & Quick Bar */}
      <div className="bg-[#070D1E]/95 border-b border-emerald-500/10 text-xs text-slate-300 py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Sparkles className="size-3.5" />
              Integrated Facility & Society Management
            </span>
            <a href={`tel:${cscPhone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="size-3.5 text-emerald-400" />
              <span>CSC Hotline: <strong className="text-white">{cscPhone}</strong></span>
            </a>
            <a href={`https://api.whatsapp.com/send?phone=${whatsappNum.replace(/[^\d+]/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors text-slate-300">
              <MessageSquare className="size-3.5 text-emerald-400" />
              <span>WhatsApp: <strong className="text-emerald-400">{whatsappNum}</strong></span>
            </a>
          </div>

          <div className="flex items-center gap-5 font-medium">
            <a href="#app-download" className="flex items-center gap-1 hover:text-emerald-400 transition-colors">
              <Smartphone className="size-3.5 text-emerald-400" />
              <span>Download Super App</span>
            </a>
            <a href="#quick-recharge" className="hover:text-emerald-400 transition-colors">Quick Recharge</a>
            <a href={`${ADMIN_PANEL_URL}/login`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold">
              <LogIn className="size-3.5" />
              <span>Client Portal Login</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B132B]/95 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
            : 'bg-[#0B132B]/75 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a href="#" className="flex items-center gap-3 group">
            {logoUrl ? (
              <img src={logoUrl} alt={siteName} className="h-10 w-auto object-contain rounded-lg" />
            ) : (
              <div className="size-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] group-hover:scale-105 transition-transform">
                <Shield className="size-6 text-white" />
              </div>
            )}
            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-white tracking-tight flex items-center gap-1.5">
                {siteName}
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                  Facility OS
                </span>
              </span>
              <span className="text-[10px] text-slate-400 tracking-wide hidden sm:block">
                Operations & Society Excellence
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item: any) => (
              <a
                key={item.id || item.label}
                href={item.url}
                className="text-sm font-medium text-slate-200 hover:text-emerald-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={`${ADMIN_PANEL_URL}/login`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors px-3 py-2 border border-slate-700 hover:border-slate-500 rounded-lg"
            >
              Admin Login
            </a>
            <a
              href={ctaLink}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-xs sm:text-sm font-bold text-white px-5 py-2.5 rounded-lg shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:scale-[1.02] transition-all flex items-center gap-2"
            >
              {ctaText}
              <ArrowRight className="size-4" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1C2541] border-b border-white/10 px-4 pt-4 pb-6 flex flex-col gap-3">
          <div className="text-xs text-emerald-400 font-bold mb-1">CSC Hotline: {cscPhone}</div>
          {navItems.map((item: any) => (
            <a
              key={item.id || item.label}
              href={item.url}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-slate-200 hover:text-emerald-400 py-1"
            >
              {item.label}
            </a>
          ))}
          <hr className="border-white/10 my-2" />
          <a
            href={`${ADMIN_PANEL_URL}/login`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-sm font-semibold text-slate-200 py-2 border border-white/10 rounded-lg"
          >
            Admin Sign In
          </a>
          <a
            href={ctaLink}
            onClick={() => setMobileOpen(false)}
            className="bg-emerald-600 text-center text-sm font-bold text-white py-2.5 rounded-lg"
          >
            {ctaText}
          </a>
        </div>
      )}
    </header>
  );
}
