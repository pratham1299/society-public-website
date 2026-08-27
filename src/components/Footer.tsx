import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

interface FooterProps {
  general: any;
  footer: any;
  contact: any;
}

export function Footer({ general, footer, contact }: FooterProps) {
  const siteName = general?.siteName || 'THE URBAN BUILD CARE';
  const tagline = general?.tagline || 'Building Maintenance & AMC Solutions';
  const description = footer?.description || 'Professional AMC services that ensure safety, efficiency and peace of mind for your building.';
  const copyrightText = footer?.copyrightText || `© ${new Date().getFullYear()} ${siteName}. All Rights Reserved.`;

  const quickLinks = (footer?.links || []).filter((l: any) => l.category === 'Quick Links');
  const legalLinks = (footer?.links || []).filter((l: any) => l.category === 'Legal');
  const resourceLinks = (footer?.links || []).filter((l: any) => l.category === 'Resources');
  const socialLinks = footer?.socialLinks || [];

  const services = [
    { label: 'Electrical Systems', url: '/services' },
    { label: 'HVAC Systems', url: '/services' },
    { label: 'Fire Safety Systems', url: '/services' },
    { label: 'Plumbing Systems', url: '/services' },
    { label: 'Civil & Structure', url: '/services' },
    { label: 'DG & Power Backup', url: '/services' },
    { label: 'Water Systems', url: '/services' },
  ];

  const address = contact?.address || general?.address || '123, Business Park, Jaipur, Rajasthan - 302001, India';
  const phone = contact?.phone || general?.supportPhone || '+91 98765 43210';
  const email = contact?.email || general?.supportEmail || 'info@theurbanbuildcare.in';

  return (
    <footer className="bg-[#081E1A] text-[#A0AEC0] font-sans">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          
          {/* Column 1: Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white w-10 h-10 rounded flex items-center justify-center hexagon-shape relative">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00A859" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                    <line x1="12" y1="18" x2="12.01" y2="18"></line>
                    <line x1="8" y1="18" x2="8.01" y2="18"></line>
                    <line x1="16" y1="18" x2="16.01" y2="18"></line>
                    <line x1="12" y1="14" x2="12.01" y2="14"></line>
                    <line x1="8" y1="14" x2="8.01" y2="14"></line>
                    <line x1="16" y1="14" x2="16.01" y2="14"></line>
                 </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white text-sm tracking-tight leading-none">{siteName}</span>
              </div>
            </div>
            <p className="text-xs text-[#A0AEC0] font-semibold mb-4 leading-relaxed">{tagline}</p>
            <p className="text-sm leading-relaxed mb-6">{description}</p>
            
            <div className="flex gap-3">
              {socialLinks.map((social: any, idx: number) => {
                return (
                  <a 
                    key={idx} 
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-[#112F28] flex items-center justify-center hover:bg-[#00A859] hover:text-white transition-colors"
                    title={social.platform}
                  >
                    <Globe className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#00A859]"></span>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link: any, idx: number) => (
                <li key={idx}>
                  <Link to={link.url} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#00A859]"></span>
            </h3>
            <ul className="space-y-3">
              {services.map((service, idx) => (
                <li key={idx}>
                  <Link to={service.url} className="text-sm hover:text-white transition-colors">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Resources
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#00A859]"></span>
            </h3>
            <ul className="space-y-3">
              {resourceLinks.map((link: any, idx: number) => (
                <li key={idx}>
                  <Link to={link.url} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#00A859]"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <Phone className="size-5 shrink-0 text-[#00A859] mt-0.5" />
                <span>{phone}</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail className="size-5 shrink-0 text-[#00A859] mt-0.5" />
                <span>{email}</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="size-5 shrink-0 text-[#00A859] mt-0.5" />
                <span className="leading-relaxed">{address}</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#051411] py-4">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>{copyrightText}</p>
          <div className="flex gap-4">
            {legalLinks.map((link: any, idx: number) => (
              <React.Fragment key={idx}>
                <Link to={link.url} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
                {idx < legalLinks.length - 1 && <span>|</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
