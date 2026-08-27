import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface TitleLine {
  text: string;
  highlight?: boolean;
}

interface PageHeroProps {
  breadcrumbLabel: string;
  titleLines: TitleLine[];
  subtitleHighlight?: string;
  leadText?: string;
  paragraphs?: string[];
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}

export function PageHero({ breadcrumbLabel, titleLines, subtitleHighlight, leadText, paragraphs = [], image, imageAlt, children }: PageHeroProps) {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-4">
              <Link to="/" className="hover:text-[#008060]">Home</Link>
              <ChevronRight className="size-3.5" />
              <span className="text-slate-700">{breadcrumbLabel}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              {titleLines.map((line, i) => (
                <span key={i} className={`block ${line.highlight ? 'text-[#008060]' : ''}`}>
                  {line.text}
                </span>
              ))}
            </h1>

            {subtitleHighlight && (
              <p className="mt-3 text-lg sm:text-xl font-bold text-[#008060]">{subtitleHighlight}</p>
            )}

            <div className="mt-3 w-14 h-1 bg-[#008060] rounded-full" />

            {leadText && <p className="mt-5 text-base font-semibold text-slate-800">{leadText}</p>}

            {paragraphs.map((p, i) => (
              <p key={i} className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
                {p}
              </p>
            ))}

            {children}
          </div>

          {image && (
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
              <img src={image} alt={imageAlt || ''} className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
