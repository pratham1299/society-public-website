import { Smartphone, QrCode } from 'lucide-react';

interface AppPromoStripProps {
  appPromo: any;
  general?: any;
}

export function AppPromoStrip({ appPromo, general }: AppPromoStripProps) {
  const siteName = general?.siteName || 'The Urban Build Care';
  const googlePlayLink = appPromo?.googlePlayLink || '#';
  const appStoreLink = appPromo?.appStoreLink || '#';
  const qrImage = appPromo?.qrImage;

  return (
    <section className="bg-slate-100 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="size-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#008060] shrink-0">
            <Smartphone className="size-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Manage, track & raise requests on the go.</p>
            <p className="text-xs text-slate-600">Download the {siteName} App</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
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
            <div className="size-14 rounded-lg border border-slate-300 bg-white flex items-center justify-center text-slate-300">
              <QrCode className="size-7" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
