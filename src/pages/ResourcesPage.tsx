import { ProductShowcase } from '../components/ProductShowcase';
import { FaqAccordion } from '../components/FaqAccordion';

export function ResourcesPage({ content }: { content: any }) {
  return (
    <>
      <ProductShowcase productShowcase={content.productShowcase} />
      <FaqAccordion faq={content.faq} />
    </>
  );
}
