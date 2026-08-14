import { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export interface WebsiteData {
  status: string;
  publishedAt?: string;
  content: {
    general: any;
    header: any;
    hero: any;
    features: any;
    solutions: any;
    howItWorks: any;
    productShowcase: any;
    statistics: any;
    testimonials: any;
    faq: any;
    contact: any;
    footer: any;
    seo: any;
  };
}

export function useWebsiteData() {
  const [data, setData] = useState<WebsiteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchWebsite() {
      try {
        const isPreview = window.location.search.includes('preview=true');
        const url = `${API_BASE_URL}/website${isPreview ? '?preview=true' : ''}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch website content');
        const json = await res.json();
        if (json.success && json.data) {
          setData(json.data);
        } else {
          throw new Error(json.message || 'Invalid CMS response');
        }
      } catch (err: any) {
        console.warn('[CMS Fetch Warning] Falling back to default landing payload:', err?.message);
        setError(err?.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWebsite();
  }, []);

  return { data, loading, error };
}
