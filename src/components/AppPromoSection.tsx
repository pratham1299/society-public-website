import { Phone, QrCode } from 'lucide-react';

interface AppPromoSectionProps {
  appPromo: any;
  ctaBanner: any;
}

export function AppPromoSection({ appPromo, ctaBanner }: AppPromoSectionProps) {
  const title = appPromo?.title || 'Your Building,';
  const highlightedTitle = appPromo?.highlightedTitle || 'Always In Your Hands.';
  const description =
    appPromo?.description || 'Raise requests, track status, access documents and stay updated – anytime, anywhere.';
  const phoneImage = appPromo?.phoneImage;
  const qrImage = appPromo?.qrImage;
  const googlePlayLink = appPromo?.googlePlayLink || '#';
  const appStoreLink = appPromo?.appStoreLink || '#';

  const ctaTitle = ctaBanner?.title || 'Need Immediate Assistance?';
  const ctaSubtitle = ctaBanner?.subtitle || 'Our support team is here to help you.';
  const ctaButtonText = ctaBanner?.buttonText || 'Call Now';
  const ctaPhone = ctaBanner?.phone || '+91 98765 43210';
  const ctaButtonLink = ctaBanner?.buttonLink || `tel:${ctaPhone.replace(/\s+/g, '')}`;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-[220px_1fr_360px]">
      <div className="hidden lg:flex bg-[#0a2229] items-center justify-center p-6">
        {phoneImage ? (
          <img src={phoneImage} alt="App preview" className="max-h-72 rounded-2xl object-contain" />
        ) : (
          <div className="w-36 h-64 rounded-3xl border-4 border-slate-700 bg-slate-800 flex items-center justify-center">
            <span className="text-[10px] text-slate-400 text-center px-3">App preview screenshot</span>
          </div>
        )}
      </div>

      <div className="bg-slate-100 flex flex-col justify-center px-4 sm:px-8 py-10 gap-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
          {title}
          <br />
          <span className="text-[#008060]">{highlightedTitle}</span>
        </h2>
        <p className="text-sm text-slate-600 max-w-sm">{description}</p>
        <div className="flex flex-wrap items-center gap-3">
          <a href={googlePlayLink} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-slate-900 px-3.5 py-2 text-[10px] font-bold text-white leading-tight">
            <span className="block text-slate-300 text-[8px] font-medium">GET IT ON</span>
            Google Play
          </a>
          <a href={appStoreLink} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-slate-900 px-3.5 py-2 text-[10px] font-bold text-white leading-tight">
            <span className="block text-slate-300 text-[8px] font-medium">Download on the</span>
            App Store
          </a>
          {qrImage ? (
            <img src={qrImage} alt="Scan to download app" className="size-14 rounded-lg border border-slate-300 object-cover" />
          ) : (
            <div className="size-14 rounded-lg border border-slate-300 bg-white flex items-center justify-center text-slate-300 shrink-0">
              <QrCode className="size-7" />
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#008060] flex flex-col justify-center px-4 sm:px-8 py-10 gap-4">
        <div className="size-11 rounded-full bg-white/15 flex items-center justify-center text-white">
          <Phone className="size-5" />
        </div>
        <div>
          <h3 className="text-lg font-extrabold text-white">{ctaTitle}</h3>
          <p className="mt-1 text-sm text-emerald-50">{ctaSubtitle}</p>
        </div>
        <a
          href={ctaButtonLink}
          className="self-start bg-white hover:bg-emerald-50 text-[#008060] text-sm font-bold px-5 py-2.5 rounded flex items-center gap-2 shadow-sm transition-colors"
        >
          <Phone className="size-4" />
          {ctaButtonText}
        </a>
      </div>
    </section>
  );
}
