import { useState, useEffect } from 'react';
import { Menu, X, Shield, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  general: any;
  header: any;
}

export function Navbar({ general, header }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoUrl = header?.logo || general?.logo;
  const siteName = general?.siteName || 'BuildCare';
  const tagline = general?.tagline || 'Building AMC Solutions';
  const navItems = (header?.navItems || []).filter((item: any) => item.enabled !== false).sort((a: any, b: any) => a.order - b.order);
  const ctaText = header?.ctaText || 'Get AMC Proposal';
  const ctaLink = header?.ctaLink || '/contact';

  const cscPhone = general?.supportPhone || '+91 98765 43210';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Client Service Cell & Quick Bar */}
      <div className="bg-[#0a2229]/95 border-b border-teal-500/10 text-xs text-slate-300 py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-teal-400 font-semibold">
              <Sparkles className="size-3.5" />
              24/7 Support
            </span>
            <a href={`tel:${cscPhone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="size-3.5 text-teal-400" />
              <span><strong className="text-white">{cscPhone}</strong></span>
            </a>
            <a href={`mailto:${general?.supportEmail || 'info@buildcare.in'}`} className="flex items-center gap-1.5 hover:text-white transition-colors text-slate-300">
              <MessageSquare className="size-3.5 text-teal-400" />
              <span><strong className="text-teal-400">{general?.supportEmail || 'info@buildcare.in'}</strong></span>
            </a>
          </div>

          <div className="flex items-center gap-5 font-medium">
            <Link
              to={ctaLink}
              className="bg-[#008060] hover:bg-[#00664d] text-white font-bold px-4 py-1.5 rounded flex items-center gap-1.5 transition-colors"
            >
              {ctaText}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-lg'
            : 'bg-white py-4 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <Link to="/" className="flex items-center gap-3 group">
            {logoUrl ? (
              <img src={logoUrl} alt={siteName} className="h-10 w-auto object-contain rounded-lg" />
            ) : (
              <div className="size-10 rounded-xl bg-[#008060] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
                <Shield className="size-6 text-white" />
              </div>
            )}
            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-[#008060] tracking-tight flex items-center gap-1.5">
                {siteName}
              </span>
              <span className="text-[10px] text-slate-500 tracking-wide hidden sm:block uppercase font-bold">
                {tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item: any) => {
              const isActive = location.pathname === item.url || (item.url !== '/' && location.pathname.startsWith(item.url));
              return (
                <Link
                  key={item.id || item.label}
                  to={item.url}
                  className={`text-sm font-semibold transition-colors relative ${
                    isActive ? 'text-[#008060]' : 'text-slate-700 hover:text-[#008060]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#008060] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-[#008060]"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-6 flex flex-col gap-3 shadow-lg">
          {navItems.map((item: any) => {
            const isActive = location.pathname === item.url;
            return (
              <Link
                key={item.id || item.label}
                to={item.url}
                onClick={() => setMobileOpen(false)}
                className={`text-base font-semibold py-2 ${
                  isActive ? 'text-[#008060]' : 'text-slate-700 hover:text-[#008060]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <hr className="border-slate-100 my-2" />
          <Link
            to={ctaLink}
            onClick={() => setMobileOpen(false)}
            className="bg-[#008060] text-center text-sm font-bold text-white py-3 rounded"
          >
            {ctaText}
          </Link>
        </div>
      )}
    </header>
  );
}
