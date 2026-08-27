import { Target, Eye } from 'lucide-react';

interface MissionVisionProps {
  aboutPage: any;
}

export function MissionVision({ aboutPage }: MissionVisionProps) {
  const image =
    aboutPage?.missionVisionImage ||
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&h=700&q=80';
  const missionTitle = aboutPage?.missionTitle || 'Our Mission';
  const missionText =
    aboutPage?.missionText ||
    'To provide reliable, efficient and cost-effective maintenance solutions that ensure safety, comfort and long-term performance of every building.';
  const visionTitle = aboutPage?.visionTitle || 'Our Vision';
  const visionText =
    aboutPage?.visionText ||
    'To be the most trusted building maintenance partner, recognized for our integrity, innovation and exceptional service standards.';

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-2xl overflow-hidden aspect-[4/3]">
            <img src={image} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="flex flex-col gap-8 lg:pl-6 lg:border-l-2 lg:border-slate-100">
            <div className="flex gap-4">
              <div className="size-11 rounded-full bg-emerald-50 flex items-center justify-center text-[#008060] shrink-0">
                <Target className="size-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{missionTitle}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{missionText}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="size-11 rounded-full bg-emerald-50 flex items-center justify-center text-[#008060] shrink-0">
                <Eye className="size-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{visionTitle}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{visionText}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
