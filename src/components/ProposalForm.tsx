import { useState } from 'react';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';

interface ProposalFormProps {
  formTitle?: string;
  formSubtitle?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export function ProposalForm({ formTitle, formSubtitle }: ProposalFormProps) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    buildingName: '',
    buildingType: '',
    location: '',
    area: '',
    floors: '',
    preferredPlan: '',
    requirements: '',
    agree: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.agree) {
      setErrorMsg('Please agree to the privacy policy to continue.');
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);

    const composedMessage = [
      `Building Type: ${form.buildingType || 'Not specified'}`,
      `Location: ${form.location || 'Not specified'}`,
      `Approx. Area: ${form.area || 'Not specified'} sq.ft.`,
      `Number of Floors: ${form.floors || 'Not specified'}`,
      `Preferred AMC Plan: ${form.preferredPlan || 'Not specified'}`,
      form.requirements ? `Additional Requirements: ${form.requirements}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch(`${API_BASE_URL}/website/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          societyName: form.buildingName,
          message: composedMessage,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
        setForm({ name: '', phone: '', email: '', buildingName: '', buildingType: '', location: '', area: '', floors: '', preferredPlan: '', requirements: '', agree: false });
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      {submitted ? (
        <div className="text-center py-10 flex flex-col items-center">
          <div className="size-14 rounded-full bg-emerald-50 text-[#008060] flex items-center justify-center mb-4">
            <CheckCircle2 className="size-8" />
          </div>
          <h3 className="text-lg font-extrabold text-slate-900">Request Submitted!</h3>
          <p className="mt-2 text-sm text-slate-600 max-w-sm">Thank you. Our team will review your building details and get back to you with a proposal.</p>
          <button onClick={() => setSubmitted(false)} className="mt-6 bg-[#008060] hover:bg-[#00664d] px-5 py-2 rounded-lg text-xs font-bold text-white cursor-pointer">
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">{formTitle || 'Request an AMC Proposal'}</h2>
            <p className="mt-1 text-xs text-slate-500">
              {formSubtitle || 'Share your building details and requirements. Our team will prepare a customized AMC proposal for you.'}
            </p>
          </div>

          {errorMsg && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600">{errorMsg}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Full Name *</label>
              <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter your full name" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Phone Number *</label>
              <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter your phone number" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Email Address *</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter your email" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Building Name (if any)</label>
              <input type="text" value={form.buildingName} onChange={(e) => setForm({ ...form, buildingName: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter your building name" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Building Type *</label>
            <select required value={form.buildingType} onChange={(e) => setForm({ ...form, buildingType: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]">
              <option value="">Select building type</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Apartments">Apartments / Society</option>
              <option value="Institution">Institution</option>
              <option value="Industrial">Industrial</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Location of Building *</label>
            <input type="text" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter your building location" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Approx. Area (sq.ft.)</label>
              <input type="text" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter area (sq.ft.)" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Number of Floors</label>
              <input type="text" value={form.floors} onChange={(e) => setForm({ ...form, floors: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter number of floors" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Preferred AMC Plan</label>
              <select value={form.preferredPlan} onChange={(e) => setForm({ ...form, preferredPlan: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]">
                <option value="">Select preferred plan</option>
                <option value="Essential AMC Plan">Essential</option>
                <option value="Standard AMC Plan">Standard</option>
                <option value="Premium AMC Plan">Premium</option>
                <option value="Not Sure">Not Sure Yet</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Additional Requirements (Optional)</label>
            <textarea rows={3} value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter any other requirements" />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-600">
            <input type="checkbox" checked={form.agree} onChange={(e) => setForm({ ...form, agree: e.target.checked })} className="mt-0.5 accent-[#008060]" />
            <span>I agree to the <a href="#" className="text-[#008060] font-semibold hover:underline">privacy policy</a>.</span>
          </label>

          <button type="submit" disabled={submitting} className="mt-1 bg-[#0a2229] hover:bg-[#0f2f38] text-sm font-bold text-white py-3 rounded-xl disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer">
            {submitting ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            Request Proposal
          </button>
        </form>
      )}
    </div>
  );
}
