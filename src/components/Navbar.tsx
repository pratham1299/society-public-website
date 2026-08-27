import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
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

  const siteName = general?.siteName || 'THE URBAN BUILD CARE';
  const tagline = general?.tagline || 'Building Maintenance & AMC Solutions';
  const navItems = (header?.navItems || []).filter((item: any) => item.enabled !== false).sort((a: any, b: any) => a.order - b.order);
  const ctaText = header?.ctaText || 'Get AMC Proposal';
  const ctaLink = header?.ctaLink || '/contact';

  const phone = general?.supportPhone || '+91 98765 43210';
  const email = general?.supportEmail || 'info@theurbanbuildcare.in';

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Utility Bar */}
      <div className="bg-[#092a1d] text-white text-xs h-10 flex items-center">
        <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center h-full">
          <div className="flex items-center gap-6 hidden sm:flex">
            <div className="flex items-center gap-2">
              <Phone className="size-3.5" />
              <span>{phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="size-3.5" />
              <span>{email}</span>
            </div>
          </div>
          <div className="flex items-center gap-4 ml-auto sm:ml-0 h-full">
            <Link 
              to={ctaLink}
              className="bg-[#00A859] hover:bg-[#008751] transition-colors text-white font-bold h-full flex items-center px-6"
            >
              {ctaText} &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className={`transition-all duration-300 bg-white border-b border-gray-100 ${scrolled ? 'shadow-sm py-2' : 'py-4'}`}>
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-[#00A859] w-12 h-12 rounded-lg flex items-center justify-center hexagon-shape relative shadow-sm">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                  <line x1="12" y1="18" x2="12.01" y2="18"></line>
                  <line x1="8" y1="18" x2="8.01" y2="18"></line>
                  <line x1="16" y1="18" x2="16.01" y2="18"></line>
                  <line x1="12" y1="14" x2="12.01" y2="14"></line>
                  <line x1="8" y1="14" x2="8.01" y2="14"></line>
                  <line x1="16" y1="14" x2="16.01" y2="14"></line>
                  <line x1="12" y1="10" x2="12.01" y2="10"></line>
                  <line x1="8" y1="10" x2="8.01" y2="10"></line>
                  <line x1="16" y1="10" x2="16.01" y2="10"></line>
               </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#1a1a1a] text-xl tracking-tight leading-none">{siteName}</span>
              <span className="text-[10px] text-[#6b7280] font-semibold tracking-wider mt-1">{tagline}</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex flex-1 justify-end items-center gap-8">
            {navItems.map((item: any) => {
              const isActive = location.pathname === item.url || (item.url !== '/' && location.pathname.startsWith(item.url));
              const hasDropdown = ['/services', '/resources'].includes(item.url);
              
              return (
                <div key={item.id} className="relative group flex items-center h-full">
                  <Link
                    to={item.url}
                    className={`text-[15px] font-semibold transition-colors flex items-center gap-1 py-2 ${
                      isActive ? 'text-[#00A859] border-b-2 border-[#00A859]' : 'text-[#4b5563] hover:text-[#00A859] border-b-2 border-transparent'
                    }`}
                  >
                    {item.label}
                    {hasDropdown && <ChevronDown className="size-4" />}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100">
          <nav className="flex flex-col p-4 max-h-[calc(100vh-80px)] overflow-y-auto">
            {navItems.map((item: any) => {
              const isActive = location.pathname === item.url;
              return (
                <Link
                  key={item.id}
                  to={item.url}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 px-4 rounded-lg text-sm font-semibold mb-1 ${
                    isActive ? 'bg-[#f4f7f6] text-[#00A859]' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3 px-4">
               <div className="flex items-center gap-2 text-sm text-gray-600"><Phone className="size-4" /> {phone}</div>
               <div className="flex items-center gap-2 text-sm text-gray-600"><Mail className="size-4" /> {email}</div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
