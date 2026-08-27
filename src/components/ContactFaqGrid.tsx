import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface ContactFaqGridProps {
  faq: any;
}

export function ContactFaqGrid({ faq }: ContactFaqGridProps) {
  const title = faq?.title || 'Frequently Asked Questions';
  const subtitle = faq?.subtitle || 'Find quick answers to common questions.';
  const rawItems = faq?.items || [];
  const items = (rawItems.length > 0 ? rawItems : []).filter((i: any) => i.enabled !== false);

  const [openId, setOpenId] = useState<string | null>(null);

  if (!items.length) return null;

  return (
    <section className="bg-slate-100 py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-px w-10 bg-slate-300" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{title}</h2>
            <span className="h-px w-10 bg-slate-300" />
          </div>
          <p className="text-sm text-slate-600">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item: any, idx: number) => {
            const id = item.id || String(idx);
            const isOpen = openId === id;
            return (
              <div key={id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : id)}
                  className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span className="text-sm font-semibold text-slate-800">{item.question}</span>
                  <span className="size-6 rounded-md bg-emerald-50 text-[#008060] flex items-center justify-center shrink-0">
                    {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
