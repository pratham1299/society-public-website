import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from './DynamicIcon';

interface CurrentOpeningsProps {
  openings: any[];
}

export function CurrentOpenings({ openings: rawOpenings }: CurrentOpeningsProps) {
  const openings = (rawOpenings?.length > 0 ? rawOpenings : defaultOpenings)
    .filter((o: any) => o.enabled !== false)
    .sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? openings : openings.slice(0, 5);

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-5">Current Openings</h2>
      <div className="flex flex-col gap-3">
        {visible.map((job: any) => (
          <div
            key={job.id || job.title}
            className="flex items-start gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#008060]/40 hover:shadow-sm transition-all"
          >
            <div className="size-11 rounded-full bg-emerald-50 flex items-center justify-center text-[#008060] shrink-0">
              <DynamicIcon name={job.icon || 'Briefcase'} className="size-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-slate-900">{job.title}</h3>
              <p className="text-xs text-slate-500 font-medium">
                {job.employmentType || 'Full Time'}
                {job.location ? ` • ${job.location}` : ''}
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">{job.description}</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 shrink-0 mt-2" />
          </div>
        ))}
      </div>
      {!showAll && openings.length > visible.length && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#008060] hover:text-[#00664d] border border-slate-200 rounded-lg px-4 py-2 cursor-pointer"
        >
          View All Openings
          <ArrowRight className="size-4" />
        </button>
      )}
    </div>
  );
}

const defaultOpenings = [
  { id: 'job-1', icon: 'Zap', title: 'Electrical Engineer', employmentType: 'Full Time', location: 'Jaipur', description: 'Manage electrical systems, preventive maintenance and ensure safety compliance.' },
  { id: 'job-2', icon: 'Snowflake', title: 'HVAC Technician', employmentType: 'Full Time', location: 'Jaipur', description: 'Handle installation, maintenance and repair of HVAC systems for optimal performance.' },
  { id: 'job-3', icon: 'Droplets', title: 'Plumbing Supervisor', employmentType: 'Full Time', location: 'Jaipur', description: 'Supervise plumbing systems, leak checks and ensure efficient water management.' },
  { id: 'job-4', icon: 'ShieldCheck', title: 'Fire & Safety Officer', employmentType: 'Full Time', location: 'Jaipur', description: 'Ensure fire safety compliance, conduct inspections and safety training.' },
  { id: 'job-5', icon: 'Building2', title: 'Civil Maintenance Engineer', employmentType: 'Full Time', location: 'Jaipur', description: 'Manage civil maintenance, repairs and building infrastructure upkeep.' },
];
