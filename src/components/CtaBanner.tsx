import { Phone } from 'lucide-react';

interface CtaBannerProps {
  ctaBanner: any;
  phone?: string;
}

export function CtaBanner({ ctaBanner, phone }: CtaBannerProps) {
  const title = ctaBanner?.title || 'Need Immediate Assistance?';
  const subtitle = ctaBanner?.subtitle || 'Our support team is available 24/7 to help you.';
  const buttonText = ctaBanner?.buttonText || 'Call Now';
  const callPhone = ctaBanner?.phone || phone || '+91 98765 43210';
  const buttonLink = ctaBanner?.buttonLink || `tel:${callPhone.replace(/\s+/g, '')}`;

  return (
    <section className="bg-[#008060]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="hidden sm:flex size-12 rounded-full bg-white/15 items-center justify-center text-white shrink-0">
            <Phone className="size-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white">{title}</h3>
            <p className="text-sm text-emerald-50">{subtitle}</p>
          </div>
        </div>
        <a
          href={buttonLink}
          className="bg-white hover:bg-emerald-50 text-[#008060] text-sm font-bold px-6 py-3 rounded flex items-center gap-2 shadow-sm transition-colors shrink-0"
        >
          <Phone className="size-4" />
          {buttonText}
        </a>
      </div>
    </section>
  );
}
