import { Shield, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from './DynamicIcon';

interface FooterProps {
  general: any;
  footer: any;
  contact: any;
}

export function Footer({ general, footer, contact }: FooterProps) {
  const siteName = general?.siteName || 'BuildCare';
  const description =
    footer?.description ||
    'Professional AMC services that ensure safety, efficiency and peace of mind for your building.';
  const copyrightText = footer?.copyrightText || '© 2025 BuildCare. All Rights Reserved.';
  const rawLinks = footer?.links || [];
  const links = rawLinks.length > 0 ? rawLinks : defaultFooterLinks;
  const socialLinks = (contact?.socialLinks || defaultSocials).filter((s: any) => s.enabled !== false);

  const phone = contact?.phone || general?.supportPhone || '+91 98765 43210';
  const email = contact?.email || general?.supportEmail || 'info@buildcare.in';
  const address = contact?.address || general?.address || '';

  const categories = Array.from(new Set(links.map((l: any) => l.category || 'Quick Links')));

  return (
    <footer className="bg-[#0a2229] border-t border-white/10 pt-16 pb-8 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-[#008060] flex items-center justify-center text-white shrink-0">
                <Shield className="size-6 text-white" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">{siteName}</span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xs">{description}</p>

            {socialLinks.length > 0 && (
              <div className="mt-1 flex items-center gap-3">
                {socialLinks.map((social: any, i: number) => (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="size-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#3ddc97] hover:border-[#3ddc97]/40 transition-colors"
                    aria-label={social.platform}
                  >
                    <DynamicIcon name={social.platform} fallback="Globe" className="size-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Link Columns */}
          {categories.map((cat: any) => {
            const catLinks = links.filter((l: any) => (l.category || 'Quick Links') === cat);
            return (
              <div key={cat}>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#3ddc97] mb-4">{cat}</h4>
                <ul className="flex flex-col gap-2.5">
                  {catLinks.map((link: any, i: number) => (
                    <li key={i}>
                      {link.url.startsWith('http') || link.url.startsWith('tel:') || link.url.startsWith('mailto:') ? (
                        <a href={link.url} target={link.url.startsWith('http') ? '_blank' : undefined} rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors">
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.url} className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Contact Us column */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#3ddc97] mb-4">Contact Us</h4>
            <ul className="flex flex-col gap-3 text-xs sm:text-sm">
              <li>
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
                  <Phone className="size-3.5 text-[#3ddc97] shrink-0" />
                  {phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
                  <Mail className="size-3.5 text-[#3ddc97] shrink-0" />
                  {email}
                </a>
              </li>
              {address && (
                <li className="flex items-start gap-2 text-slate-300">
                  <MapPin className="size-3.5 text-[#3ddc97] shrink-0 mt-0.5" />
                  <span>{address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{copyrightText}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#3ddc97] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#3ddc97] transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const defaultFooterLinks = [
  { label: 'Home', url: '/', category: 'Quick Links' },
  { label: 'About Us', url: '/about', category: 'Quick Links' },
  { label: 'AMC Plans', url: '/amc-plans', category: 'Quick Links' },
  { label: 'Buildings We Maintain', url: '/buildings', category: 'Quick Links' },
  { label: 'Contact Us', url: '/contact', category: 'Quick Links' },

  { label: 'Blogs', url: '/resources', category: 'Resources' },
  { label: 'Case Studies', url: '/resources', category: 'Resources' },
  { label: 'Maintenance Tips', url: '/resources', category: 'Resources' },
  { label: 'FAQs', url: '/resources', category: 'Resources' },
  { label: 'Downloads', url: '/resources', category: 'Resources' },
];

const defaultSocials = [
  { platform: 'Linkedin', url: 'https://www.linkedin.com/', enabled: true },
  { platform: 'Facebook', url: 'https://www.facebook.com/', enabled: true },
  { platform: 'Instagram', url: 'https://www.instagram.com/', enabled: true },
  { platform: 'Youtube', url: 'https://www.youtube.com/', enabled: true },
];
