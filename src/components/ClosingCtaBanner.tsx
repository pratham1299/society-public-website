import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

interface ClosingCtaBannerProps {
  closingCta: any;
}

export function ClosingCtaBanner({ closingCta }: ClosingCtaBannerProps) {
  const title = closingCta?.title || "Let's Take Care of Your Building.";
  const subtitle = closingCta?.subtitle || 'Talk to our experts for a customized AMC solution for your property.';
  const primaryButtonText = closingCta?.primaryButtonText || 'Request AMC Proposal';
  const primaryButtonLink = closingCta?.primaryButtonLink || '/contact';
  const secondaryButtonText = closingCta?.secondaryButtonText || 'Call Now';
  const phone = closingCta?.phone || '';
  const secondaryButtonLink = closingCta?.secondaryButtonLink || (phone ? `tel:${phone.replace(/\s+/g, '')}` : '#');

  return (
    <section className="bg-[#0a2229]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="text-center lg:text-left">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">{title}</h2>
          <p className="mt-1.5 text-sm text-slate-300">{subtitle}</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <Link
            to={primaryButtonLink}
            className="w-full sm:w-auto bg-[#008060] hover:bg-[#00664d] text-sm font-bold text-white px-6 py-3 rounded flex items-center justify-center gap-2 transition-colors"
          >
            {primaryButtonText}
            <ArrowRight className="size-4" />
          </Link>
          <a
            href={secondaryButtonLink}
            className="w-full sm:w-auto border border-white/30 hover:border-white text-sm font-bold text-white px-6 py-3 rounded flex items-center justify-center gap-2 transition-colors"
          >
            <Phone className="size-4" />
            {secondaryButtonText}
          </a>
        </div>
      </div>
    </section>
  );
}
