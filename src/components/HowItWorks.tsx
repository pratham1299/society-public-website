import { DynamicIcon } from './DynamicIcon';
import { ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  howItWorks: any;
}

export function HowItWorks({ howItWorks }: HowItWorksProps) {
  const title = howItWorks?.title || 'Operational Workflow & Dispatch Pipeline';
  const subtitle = howItWorks?.subtitle || 'A structured, automated 4-step process from service request to verified resolution.';
  const rawSteps = howItWorks?.steps || [];
  const steps = (rawSteps.length > 0 ? rawSteps : defaultSteps).filter((s: any) => s.enabled !== false);

  if (!steps.length) return null;

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-[#070D1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
            Operational Workflow
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {subtitle}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {steps.map((step: any, idx: number) => (
            <div key={idx} className="relative group text-center flex flex-col items-center">
              {/* Step Counter Badge */}
              <div className="relative mb-6">
                <div className="size-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white text-xl font-bold shadow-[0_0_25px_rgba(16,185,129,0.4)] group-hover:scale-110 transition-transform">
                  <DynamicIcon name={step.icon || 'CheckCircle2'} className="size-7 text-white" />
                </div>
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs font-extrabold size-6 rounded-full flex items-center justify-center border-2 border-[#070D1E]">
                  {step.stepNumber || idx + 1}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                {step.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {step.description}
              </p>

              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 -right-4 text-emerald-500/40">
                  <ArrowRight className="size-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const defaultSteps = [
  {
    stepNumber: 1,
    title: 'Request / Ticket Submission',
    description: 'Resident or CSC hotline creates a ticket with category, priority, and photo proof.',
    icon: 'FileText',
    enabled: true,
  },
  {
    stepNumber: 2,
    title: 'Automated Supervisor Triage',
    description: 'Complaint is instantly routed to society supervisor desk with SLA deadline warning timers.',
    icon: 'GitPullRequest',
    enabled: true,
  },
  {
    stepNumber: 3,
    title: 'FieldCoordinator Dispatch & Execution',
    description: 'Supervisor assigns specialized field coordinator who receives push alerts and executes on-site work.',
    icon: 'Wrench',
    enabled: true,
  },
  {
    stepNumber: 4,
    title: 'Verification & Quality Sign-Off',
    description: 'FieldCoordinator uploads completion photo; resident approves and submits feedback rating.',
    icon: 'CheckCircle2',
    enabled: true,
  },
];
