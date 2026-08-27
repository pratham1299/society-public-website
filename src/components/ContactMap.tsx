import { MapPin, ArrowRight } from 'lucide-react';

interface ContactMapProps {
  general: any;
  contact: any;
}

export function ContactMap({ general, contact }: ContactMapProps) {
  const siteName = general?.siteName || 'The Urban Build Care';
  const address = contact?.address || general?.address || '123, Business Park, Jaipur, Rajasthan - 302001, India';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-64 sm:h-80 bg-[repeating-linear-gradient(45deg,#eef2f1_0,#eef2f1_10px,#e4ebe9_10px,#e4ebe9_20px)]">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center text-slate-400 hover:text-[#008060] transition-colors"
        >
          <MapPin className="size-10" />
        </a>

        <div className="absolute top-4 left-4 bg-white rounded-xl shadow-md border border-slate-100 p-4 max-w-xs">
          <h3 className="text-sm font-bold text-slate-900">{siteName}</h3>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">{address}</p>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#008060] hover:text-[#00664d]">
            View on Google Maps
            <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
