import { DynamicIcon } from './DynamicIcon';

interface HowItWorksProps {
  howItWorks: any;
}

export function HowItWorks({ howItWorks }: HowItWorksProps) {
  const title = howItWorks?.title || 'How Our AMC Works';
  const subtitle = howItWorks?.subtitle || 'A structured, transparent 5-step process from building assessment to ongoing reporting.';
  const rawSteps = howItWorks?.steps || [];
  const steps = (rawSteps.length > 0 ? rawSteps : defaultSteps)
    .filter((s: any) => s.enabled !== false)
    .sort((a: any, b: any) => (a.stepNumber || 0) - (b.stepNumber || 0));

  if (!steps.length) return null;

  return (
    <section className="py-20 sm:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">{subtitle}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative">
          {steps.map((step: any, idx: number) => (
            <div key={idx} className="relative flex flex-col items-center text-center">
              <div className="relative mb-5">
                <div className="size-16 rounded-full bg-white border-2 border-[#008060]/20 flex items-center justify-center text-[#008060] shadow-sm">
                  <DynamicIcon name={step.icon || 'CheckCircle2'} className="size-6" />
                </div>
                <span className="absolute -top-1 -right-1 bg-[#008060] text-white text-[11px] font-extrabold size-6 rounded-full flex items-center justify-center border-2 border-slate-50">
                  {String(step.stepNumber || idx + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{step.description}</p>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+40px)] right-[calc(-50%+40px)] border-t-2 border-dashed border-[#008060]/25" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultSteps = [
  { stepNumber: 1, title: 'Building Assessment', description: 'We analyze your building and existing systems.', icon: 'ClipboardList', enabled: true },
  { stepNumber: 2, title: 'Asset Mapping', description: 'All assets & systems are mapped and documented.', icon: 'Network', enabled: true },
  { stepNumber: 3, title: 'AMC Plan & Scope', description: 'Customized AMC plan based on your needs and priorities.', icon: 'FileText', enabled: true },
  { stepNumber: 4, title: 'Preventive Maintenance', description: 'Scheduled inspections and preventive maintenance.', icon: 'Wrench', enabled: true },
  { stepNumber: 5, title: 'Reporting & Closure', description: 'Digital reports, issue tracking and timely closure.', icon: 'BarChart3', enabled: true },
];
