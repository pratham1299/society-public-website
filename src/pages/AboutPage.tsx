import { WhyChooseUs } from '../components/WhyChooseUs';
import { HowItWorks } from '../components/HowItWorks';
import { Testimonials } from '../components/Testimonials';

export function AboutPage({ content }: { content: any }) {
  return (
    <>
      <WhyChooseUs whyChooseUs={content.whyChooseUs} />
      <HowItWorks howItWorks={content.howItWorks} />
      <Testimonials testimonials={content.testimonials} />
    </>
  );
}
