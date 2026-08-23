import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqAccordionProps {
  faq: any;
}

export function FaqAccordion({ faq }: FaqAccordionProps) {
  const title = faq?.title || 'Frequently Asked Questions';
  const subtitle = faq?.subtitle || 'Find clear answers to common questions about our AMC plans and services.';
  const rawItems = faq?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultFaqs).filter((i: any) => i.enabled !== false);

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-[#008060] uppercase tracking-widest bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100">
            Got Questions?
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <p className="mt-4 text-base text-slate-600">{subtitle}</p>
        </div>

        <div className="mt-12 flex flex-col gap-4">
          {items.map((item: any, idx: number) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.id || idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-colors hover:border-[#008060]/30"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 pr-4 flex items-center gap-3">
                    <HelpCircle className="size-5 text-[#008060] shrink-0" />
                    {item.question}
                  </span>
                  <div
                    className={`size-8 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 border border-slate-200 transition-transform ${
                      isOpen ? 'rotate-180 text-[#008060] border-emerald-200' : 'text-slate-400'
                    }`}
                  >
                    <ChevronDown className="size-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100">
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

const defaultFaqs = [
  {
    id: 'faq-1',
    question: 'How do I request an AMC proposal?',
    answer: 'Call our 24/7 support line, email us, or submit the Contact Us form and our team will prepare a customized AMC proposal for your building.',
    enabled: true,
  },
  {
    id: 'faq-2',
    question: 'What systems are covered under an AMC plan?',
    answer: 'Our AMC plans cover electrical systems, HVAC, fire safety, plumbing & water systems, DG & power backup, and civil & structure maintenance, depending on the plan tier chosen.',
    enabled: true,
  },
  {
    id: 'faq-3',
    question: 'How often are inspections carried out?',
    answer: 'Inspection frequency depends on your plan — Essential plans include quarterly inspections, Standard plans are monthly, and Premium plans include continuous monitoring with monthly reports.',
    enabled: true,
  },
  {
    id: 'faq-4',
    question: 'Do I get a report after every inspection?',
    answer: 'Yes. Every inspection results in a digital report with photos, system status, and recommendations, plus a consolidated monthly building health report.',
    enabled: true,
  },
  {
    id: 'faq-5',
    question: 'What is your response time for emergency breakdowns?',
    answer: 'Our 24/7 support team responds to emergency breakdowns immediately, with on-site engineer dispatch based on your plan’s SLA.',
    enabled: true,
  },
];
