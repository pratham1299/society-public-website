import { useState } from 'react';
import { Send, Loader2, CheckCircle2, MessageCircle } from 'lucide-react';

interface JobApplicationFormProps {
  openings: any[];
  whatsappNumber?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export function JobApplicationForm({ openings, whatsappNumber }: JobApplicationFormProps) {
  const positions = (openings?.length > 0 ? openings : []).map((o: any) => o.title);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    position: positions[0] || '',
    experience: '',
    location: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const composedMessage = [
      `Position Interested In: ${form.position || 'Not specified'}`,
      `Years of Experience: ${form.experience || 'Not specified'}`,
      `Current Location: ${form.location || 'Not specified'}`,
      form.message ? `Message: ${form.message}` : '',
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
          societyName: `Job Application — ${form.position}`,
          message: composedMessage,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
        setForm({ name: '', email: '', phone: '', position: positions[0] || '', experience: '', location: '', message: '' });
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
          <h3 className="text-lg font-extrabold text-slate-900">Application Submitted!</h3>
          <p className="mt-2 text-sm text-slate-600 max-w-sm">Thank you for applying. Our HR team will review your details and get in touch.</p>
          <button onClick={() => setSubmitted(false)} className="mt-6 bg-[#008060] hover:bg-[#00664d] px-5 py-2 rounded-lg text-xs font-bold text-white cursor-pointer">
            Send Another Application
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h2 className="text-lg font-extrabold text-slate-900">Send Us Your Details</h2>

          {errorMsg && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600">{errorMsg}</div>}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Full Name *</label>
            <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter your full name" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Email Address *</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter your email" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Phone Number *</label>
              <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter your phone number" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Position Interested In *</label>
            <select required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]">
              <option value="">Select Position</option>
              {positions.map((p: string) => (
                <option key={p} value={p}>{p}</option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Years of Experience *</label>
            <select required value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]">
              <option value="">Select Experience</option>
              <option value="0-1 years">0-1 years</option>
              <option value="1-3 years">1-3 years</option>
              <option value="3-5 years">3-5 years</option>
              <option value="5+ years">5+ years</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Current Location *</label>
            <input type="text" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Enter your current location" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Message (Optional)</label>
            <textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]" placeholder="Write a message" />
          </div>

          <button type="submit" disabled={submitting} className="mt-1 bg-[#0a2229] hover:bg-[#0f2f38] text-sm font-bold text-white py-3 rounded-xl disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer">
            {submitting ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            Submit Application
          </button>

          {whatsappNumber && (
            <>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex-1 h-px bg-slate-200" />
                OR
                <span className="flex-1 h-px bg-slate-200" />
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3">
                <div className="flex items-center gap-3">
                  <div className="size-9 rounded-full bg-emerald-50 flex items-center justify-center text-[#008060] shrink-0">
                    <MessageCircle className="size-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Connect with WhatsApp</p>
                    <p className="text-[11px] text-slate-500">Have questions or want to apply quickly? Chat with us.</p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${whatsappNumber.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 border border-[#008060] text-[#008060] hover:bg-emerald-50 text-xs font-bold px-3.5 py-2 rounded-lg"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </>
          )}
        </form>
      )}
    </div>
  );
}
