import { Shield, Phone, Mail, MapPin, Lock, CreditCard } from 'lucide-react';
import { DynamicIcon } from './DynamicIcon';

interface FooterProps {
  general: any;
  footer: any;
  contact: any;
}

export function Footer({ general, footer, contact }: FooterProps) {
  const siteName = general?.siteName || 'Enviro SocietyOS';
  const description =
    footer?.description ||
    'As an Integrated Facility Management Company, we provide end-to-end services bringing together a centralized, quality-efficient and cost-effective approach for residential and commercial spaces.';
  const copyrightText = footer?.copyrightText || '© 2026 Enviro India. All rights reserved.';
  const rawLinks = footer?.links || [];
  const links = rawLinks.length > 0 ? rawLinks : defaultFooterLinks;
  const socialLinks = (contact?.socialLinks || defaultSocials).filter((s: any) => s.enabled !== false);

  const categories = Array.from(new Set(links.map((l: any) => l.category || 'More Information')));

  return (
    <footer className="bg-[#070D1E] border-t border-white/10 pt-16 pb-12 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Office Addresses (Enviro Template) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <a href="#" className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                <Shield className="size-6 text-white" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">{siteName}</span>
            </a>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              {description}
            </p>

            <div className="mt-2 space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Corporate Office:</strong><br />
                  Vatika City Centre 5th Floor, Tower A, Sector 83, Vatika India Next, Gurugram - 122012, India
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Registered Office:</strong><br />
                  Enviro Integrated Facility Services Pvt. Ltd., Devika Towers, Nehru Place, New Delhi - 110019
                </div>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <a href="tel:08069191910" className="flex items-center gap-1.5 text-emerald-400 font-bold hover:underline">
                  <Phone className="size-3.5" /> CSC: 0806 9191 910
                </a>
                <a href="mailto:contact@enviroindia.in" className="flex items-center gap-1.5 text-slate-300 hover:text-white">
                  <Mail className="size-3.5 text-emerald-400" /> contact@enviroindia.in
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            {socialLinks.length > 0 && (
              <div className="mt-4 flex items-center gap-3">
                {socialLinks.map((social: any, i: number) => (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="size-9 rounded-xl bg-[#1C2541] border border-white/10 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                    aria-label={social.platform}
                  >
                    <DynamicIcon name={social.platform} fallback="Globe" className="size-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2 & 3: Quick Links & Services */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {categories.map((cat: any) => {
              const catLinks = links.filter((l: any) => (l.category || 'More Information') === cat);
              return (
                <div key={cat}>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-4">{cat}</h4>
                  <ul className="flex flex-col gap-2.5">
                    {catLinks.map((link: any, i: number) => (
                      <li key={i}>
                        <a
                          href={link.url}
                          className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

        </div>

        {/* Security & Payment Badges Banner */}
        <div className="py-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Lock className="size-4 text-emerald-400" />
            <span>Completely Safe & Secure Payment Gateway</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="size-4 text-emerald-400" />
            <span>Accepts Net Banking, UPI, Credit & Debit Cards</span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">CIN: U55101DL2004PTC126079</span>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{copyrightText}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Cancellation & Refund</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const defaultFooterLinks = [
  { label: 'About Us', url: '#', category: 'More Information' },
  { label: 'Success Stories', url: '#', category: 'More Information' },
  { label: 'Portfolio', url: '#', category: 'More Information' },
  { label: 'Careers', url: '#', category: 'More Information' },
  { label: 'Newsletter', url: '#', category: 'More Information' },
  { label: 'e-Brochure', url: '#', category: 'More Information' },
  
  { label: 'Operations & Maintenance', url: '#features', category: 'Our Services' },
  { label: 'Building Soft Services', url: '#features', category: 'Our Services' },
  { label: 'Business Support', url: '#features', category: 'Our Services' },
  { label: 'Super App Download', url: '#app-download', category: 'Our Services' },
  { label: 'Quick Recharge', url: '#quick-recharge', category: 'Our Services' },

  { label: 'Client Login', url: 'http://localhost:5174/login', category: 'Quick Portals' },
  { label: 'CSC Helpline', url: 'tel:08069191910', category: 'Quick Portals' },
  { label: 'WhatsApp Support', url: 'https://api.whatsapp.com/send?phone=+918800009776', category: 'Quick Portals' },
  { label: 'Contact Us', url: '#contact', category: 'Quick Portals' },
];

const defaultSocials = [
  { platform: 'Twitter', url: 'https://twitter.com/enviro_india', enabled: true },
  { platform: 'Linkedin', url: 'https://www.linkedin.com/in/enviroindia/', enabled: true },
  { platform: 'Instagram', url: 'https://www.instagram.com/enviroindia/', enabled: true },
  { platform: 'Facebook', url: 'https://www.facebook.com/envirobyvatika/', enabled: true },
  { platform: 'Youtube', url: 'https://www.youtube.com/channel/UCtCj8Q5OR4kfwgdzsEyt9jA/videos', enabled: true },
];
