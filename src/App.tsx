import { useWebsiteData } from './hooks/useWebsiteData';
import { SeoHead } from './components/SeoHead';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { Features } from './components/Features';
import { Solutions } from './components/Solutions';
import { HowItWorks } from './components/HowItWorks';
import { ProductShowcase } from './components/ProductShowcase';
import { Testimonials } from './components/Testimonials';
import { FaqAccordion } from './components/FaqAccordion';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { Loader2 } from 'lucide-react';

export function App() {
  const { data, loading } = useWebsiteData();

  const content: Record<string, any> = data?.content || {};
  const isPreview = window.location.search.includes('preview=true');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0D] flex flex-col items-center justify-center text-white">
        <Loader2 className="size-10 text-purple-500 animate-spin mb-4" />
        <p className="text-sm font-semibold tracking-wider uppercase text-purple-400">Loading SocietyOS...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0D] text-slate-100 selection:bg-purple-600 selection:text-white relative">
      <SeoHead general={content.general} seo={content.seo} />

      {/* Preview Mode Banner */}
      {isPreview && (
        <div className="bg-amber-500 text-black text-xs font-bold text-center py-2 sticky top-0 z-[60] shadow-md flex items-center justify-center gap-2">
          <span>⚠️ PREVIEW MODE — Viewing Unpublished Draft Content</span>
          <a href="/" className="underline text-black hover:opacity-80">Exit Preview</a>
        </div>
      )}

      <Navbar general={content.general} header={content.header} />
      
      <main>
        <Hero hero={content.hero} />
        <StatsBar statistics={content.statistics} />
        <Features features={content.features} />
        <Solutions solutions={content.solutions} />
        <HowItWorks howItWorks={content.howItWorks} />
        <ProductShowcase productShowcase={content.productShowcase} />
        <Testimonials testimonials={content.testimonials} />
        <FaqAccordion faq={content.faq} />
        <ContactForm contact={content.contact} />
      </main>

      <Footer general={content.general} footer={content.footer} contact={content.contact} />
    </div>
  );
}

export default App;
