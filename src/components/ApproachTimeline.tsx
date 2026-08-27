import { DynamicIcon } from './DynamicIcon';

interface ApproachTimelineProps {
  howItWorks: any;
}

export function ApproachTimeline({ howItWorks }: ApproachTimelineProps) {
  const title = howItWorks?.title || 'How We Work';
  const subtitle =
    howItWorks?.subtitle ||
    'We follow a structured process that ensures preventive care, quick response and long-term performance of your building systems.';
  const rawSteps = howItWorks?.steps || [];
  const steps = (rawSteps.length > 0 ? rawSteps : defaultSteps)
    .filter((s: any) => s.enabled !== false)
    .sort((a: any, b: any) => (a.stepNumber || 0) - (b.stepNumber || 0));

  if (!steps.length) return null;

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <div className="mt-3 w-14 h-1 bg-[#008060] rounded-full mx-auto" />
          <p className="mt-4 text-sm sm:text-base text-slate-600">{subtitle}</p>
        </div>

        <div className="mt-14 flex flex-col gap-10">
          {steps.map((step: any, idx: number) => (
            <div key={idx} className="flex gap-5 sm:gap-8">
              <div className="flex flex-col items-center shrink-0">
                <div className="relative">
                  <div className="size-16 rounded-full bg-white border-2 border-[#008060]/25 flex items-center justify-center text-[#008060]">
                    <DynamicIcon name={step.icon || 'CheckCircle2'} className="size-6" />
                  </div>
                  <span className="absolute -top-1 -right-1 bg-[#008060] text-white text-[11px] font-extrabold size-6 rounded-full flex items-center justify-center border-2 border-white">
                    {String(step.stepNumber || idx + 1).padStart(2, '0')}
                  </span>
                </div>
                {idx < steps.length - 1 && <div className="flex-1 w-px border-l-2 border-dashed border-[#008060]/25 my-2" />}
              </div>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center pb-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
                {step.image && (
                  <div className="rounded-xl overflow-hidden aspect-video shadow-sm">
                    <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultSteps = [
  { stepNumber: 1, title: 'Understand', description: 'We understand your building, its usage, age, critical systems and maintenance history to identify your exact requirements.', icon: 'MessagesSquare' },
  { stepNumber: 2, title: 'Assess', description: 'Our experts inspect and evaluate the condition of key systems and identify existing issues and potential risks.', icon: 'ClipboardSearch' },
  { stepNumber: 3, title: 'Plan', description: "We create a customized AMC plan based on your building's needs, priorities and the right maintenance frequency.", icon: 'CalendarCog' },
  { stepNumber: 4, title: 'Prevent & Maintain', description: 'Our team carries out scheduled preventive maintenance and timely corrective actions to reduce breakdowns and extend asset life.', icon: 'Cog' },
  { stepNumber: 5, title: 'Monitor & Report', description: 'We track maintenance activities, monitor performance and share clear, transparent reports for complete visibility.', icon: 'FileCheck2' },
];
