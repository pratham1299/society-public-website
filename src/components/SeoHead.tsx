import { useEffect } from 'react';

interface SeoHeadProps {
  general: any;
  seo: any;
}

export function SeoHead({ general, seo }: SeoHeadProps) {
  useEffect(() => {
    const metaTitle = seo?.metaTitle || general?.siteName || 'BuildCare — Building AMC Solutions';
    const metaDesc = seo?.metaDescription || general?.siteDescription || 'End-to-end Annual Maintenance Contract solutions for safe, efficient and well-maintained buildings.';
    const canonical = seo?.canonicalUrl || 'https://www.buildcare.in';
    const ogTitle = seo?.ogTitle || metaTitle;
    const ogDesc = seo?.ogDescription || metaDesc;
    const ogImage = seo?.ogImage || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&h=630&q=80';

    document.title = metaTitle;

    // Helper to update or create meta tags
    const updateMeta = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (property) el.setAttribute('property', name);
        else el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    updateMeta('description', metaDesc);
    updateMeta('keywords', seo?.keywords || 'society management, complaint tracking');
    updateMeta('og:title', ogTitle, true);
    updateMeta('og:description', ogDesc, true);
    updateMeta('og:image', ogImage, true);
    updateMeta('og:url', canonical, true);
    updateMeta('og:type', 'website', true);

    // Canonical link
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonical);
  }, [general, seo]);

  return null;
}
