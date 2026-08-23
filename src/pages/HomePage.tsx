import { Hero } from '../components/Hero';
import { StatsBar } from '../components/StatsBar';
import { CtaBanner } from '../components/CtaBanner';

export function HomePage({ content }: { content: any }) {
  return (
    <>
      <Hero hero={content.hero} />
      <StatsBar statistics={content.statistics} />
      <CtaBanner ctaBanner={content.ctaBanner} phone={content.general?.supportPhone} />
    </>
  );
}
