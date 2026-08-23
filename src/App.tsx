import { Routes, Route } from 'react-router-dom';
import { useWebsiteData } from './hooks/useWebsiteData';
import { SeoHead } from './components/SeoHead';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Loader2 } from 'lucide-react';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AmcPlansPage } from './pages/AmcPlansPage';
import { BuildingsPage } from './pages/BuildingsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  const { data, loading } = useWebsiteData();

  const content: Record<string, any> = data?.content || {};
  const isPreview = window.location.search.includes('preview=true');

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-slate-900">
        <Loader2 className="size-10 text-[#008060] animate-spin mb-4" />
        <p className="text-sm font-semibold tracking-wider uppercase text-[#008060]">Loading BuildCare...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-teal-600 selection:text-white relative font-sans">
      <SeoHead general={content.general} seo={content.seo} />

      {/* Preview Mode Banner */}
      {isPreview && (
        <div className="bg-amber-500 text-black text-xs font-bold text-center py-2 sticky top-0 z-[60] shadow-md flex items-center justify-center gap-2">
          <span>⚠️ PREVIEW MODE — Viewing Unpublished Draft Content</span>
          <a href="/" className="underline text-black hover:opacity-80">Exit Preview</a>
        </div>
      )}

      <Navbar general={content.general} header={content.header} />
      
      <main className="min-h-[calc(100vh-400px)] pt-[104px] sm:pt-[112px]">
        <Routes>
          <Route path="/" element={<HomePage content={content} />} />
          <Route path="/about" element={<AboutPage content={content} />} />
          <Route path="/amc-plans" element={<AmcPlansPage content={content} />} />
          <Route path="/buildings" element={<BuildingsPage content={content} />} />
          <Route path="/resources" element={<ResourcesPage content={content} />} />
          <Route path="/contact" element={<ContactPage content={content} />} />
        </Routes>
      </main>

      <Footer general={content.general} footer={content.footer} contact={content.contact} />
    </div>
  );
}

export default App;
