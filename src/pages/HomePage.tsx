import { Hero } from '../components/Hero';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Solutions } from '../components/Solutions';
import { ProductShowcase } from '../components/ProductShowcase';
import { Calendar, PhoneCall, Users, Cpu } from 'lucide-react';

export function HomePage({ content }: { content: any }) {
  const featureItems = content.features?.items || [];

  const getFeatureIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case 'calendar': return <Calendar className="size-8 text-[#00A859] mb-4 mx-auto" />;
      case 'phone': return <PhoneCall className="size-8 text-[#00A859] mb-4 mx-auto" />;
      case 'users': return <Users className="size-8 text-[#00A859] mb-4 mx-auto" />;
      case 'cpu': return <Cpu className="size-8 text-[#00A859] mb-4 mx-auto" />;
      default: return <Calendar className="size-8 text-[#00A859] mb-4 mx-auto" />;
    }
  };

  return (
    <>
      <Hero hero={content.hero} statistics={content.statistics} />
      
      {/* Feature Quick Highlights */}
      <section className="py-12 bg-white border-b border-gray-100">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
               {featureItems.map((item: any, idx: number) => (
                 <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:border-[#00A859] transition-colors">
                    {getFeatureIcon(item.icon)}
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base">{item.title}</h3>
                 </div>
               ))}
            </div>
         </div>
      </section>

      <WhyChooseUs whyChooseUs={content.whyChooseUs} />
      
      <Solutions solutions={content.solutions} />
      
      <ProductShowcase showcase={content.showcase} />
    </>
  );
}
