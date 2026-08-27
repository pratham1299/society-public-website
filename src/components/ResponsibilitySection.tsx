interface ResponsibilitySectionProps {
  buildingsPage: any;
}

export function ResponsibilitySection({ buildingsPage }: ResponsibilitySectionProps) {
  const title = buildingsPage?.responsibilityTitle || 'Your Building,';
  const highlighted = buildingsPage?.responsibilityHighlighted || 'Our Responsibility.';
  const text =
    buildingsPage?.responsibilityText ||
    'We ensure the safety, efficiency and longevity of your property with reliable maintenance and dedicated support.';
  const image1 =
    buildingsPage?.responsibilityImage1 ||
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&h=900&q=80';
  const image2 = buildingsPage?.responsibilityImage2;

  return (
    <section className="bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {title}
              <br />
              <span className="text-[#008060]">{highlighted}</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-md">{text}</p>
          </div>

          <div className="relative h-64 sm:h-80">
            <div className="absolute left-0 top-0 w-3/4 h-full rounded-2xl overflow-hidden shadow-lg -rotate-2">
              <img src={image1} alt="" className="w-full h-full object-cover" />
            </div>
            {image2 && (
              <div className="absolute right-0 bottom-0 w-1/2 h-2/3 rounded-2xl overflow-hidden shadow-lg rotate-3 border-4 border-white">
                <img src={image2} alt="" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
