import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqAccordionProps {
  faq: any;
}

export function FaqAccordion({ faq }: FaqAccordionProps) {
  const title = faq?.title || 'Frequently Asked Questions';
  const subtitle = faq?.subtitle || 'Find answers to common questions about Enviro Integrated Facility & Society Management.';
  const rawItems = faq?.items || [];
  const items = (rawItems.length > 0 ? rawItems : defaultFaqs).filter((i: any) => i.enabled !== false);

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <section id="faq" className="py-24 bg-[#0B132B] border-y border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
            Client & Resident Q&A
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {subtitle}
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-4">
          {items.map((item: any, idx: number) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.id || idx}
                className="glow-card rounded-2xl border border-white/10 overflow-hidden transition-colors hover:border-emerald-500/30"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-white pr-4 flex items-center gap-3">
                    <HelpCircle className="size-5 text-emerald-400 shrink-0" />
                    {item.question}
                  </span>
                  <div
                    className={`size-8 rounded-lg bg-[#070D1E] flex items-center justify-center shrink-0 border border-white/10 transition-transform ${
                      isOpen ? 'rotate-180 text-emerald-400 border-emerald-500/40' : 'text-slate-400'
                    }`}
                  >
                    <ChevronDown className="size-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm sm:text-base text-slate-300 leading-relaxed border-t border-white/10">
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
    question: 'How do residents reach the Client Service Cell (CSC)?',
    answer: 'Residents can call our 24/7 hotline at 0806 9191 910, send a message on WhatsApp at +91 88000 09776, or raise a service ticket directly via the Enviro Super App.',
    enabled: true,
  },
  {
    id: 'faq-2',
    question: 'What facility services are covered under Operations & Maintenance?',
    answer: 'We cover electrical motor & powerhouse maintenance, fire protection testing, lift/elevator OEM tie-ups, HVAC air conditioning, DG generator operations, CCTV perimeter surveillance, boom barriers, plumbing, and parking management.',
    enabled: true,
  },
  {
    id: 'faq-3',
    question: 'How does automatic SLA tracking and supervisor dispatch work?',
    answer: 'When a ticket is created, automated countdown timers trigger based on ticket priority. If a ticket remains unassigned or unresolved near deadline, supervisor alerts and escalation warnings fire automatically.',
    enabled: true,
  },
  {
    id: 'faq-4',
    question: 'Is data isolated between different societies?',
    answer: 'Yes! Our platform provides strict multi-tenant isolation. Supervisors, fieldCoordinators, and board members can only see complaints, members, and audit logs within their assigned society.',
    enabled: true,
  },
  {
    id: 'faq-5',
    question: 'Can society administrators update landing page text and branding from the Admin Panel?',
    answer: 'Yes! The built-in Website CMS allows board administrators to update hero text, logos, services, testimonials, FAQs, and SEO metadata directly from the Admin Panel.',
    enabled: true,
  },
];
