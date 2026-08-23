import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from 'lucide-react';

interface ContactFormProps {
  contact: any;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export function ContactForm({ contact }: ContactFormProps) {
  const title = contact?.title || 'Get in Touch';
  const subtitle =
    contact?.subtitle ||
    'Ready for safe, well-maintained buildings? Contact our team for a customized AMC proposal.';
  const email = contact?.email || 'info@buildcare.in';
  const phone = contact?.phone || '+91 98765 43210';
  const address = contact?.address || '123, Business Park, Jaipur, Rajasthan - 302001';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    societyName: '',
    serviceInterest: 'Essential AMC Plan',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch(`${API_BASE_URL}/website/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
        setForm({ name: '', email: '', phone: '', societyName: '', serviceInterest: 'Essential AMC Plan', message: '' });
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
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Info Side */}
          <div>
            <span className="text-xs font-bold text-[#008060] uppercase tracking-widest bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100">
              Contact & Proposals
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
            <p className="mt-4 text-base text-slate-600">{subtitle}</p>

            <div className="mt-10 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#008060] shrink-0">
                  <Phone className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase">24/7 Support</p>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="text-base font-bold text-slate-900 hover:text-[#008060]">
                    {phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#008060] shrink-0">
                  <Mail className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase">Email</p>
                  <a href={`mailto:${email}`} className="text-base font-semibold text-slate-900 hover:text-[#008060]">
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#008060] shrink-0">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase">Office</p>
                  <p className="text-sm font-medium text-slate-700">{address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg">
            {submitted ? (
              <div className="text-center py-12 flex flex-col items-center">
                <div className="size-16 rounded-full bg-emerald-50 text-[#008060] flex items-center justify-center mb-4">
                  <CheckCircle2 className="size-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">Message Submitted!</h3>
                <p className="mt-2 text-sm text-slate-600 max-w-sm">
                  Thank you for reaching out. Our team will contact you shortly with your AMC proposal.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 bg-[#008060] hover:bg-[#00664d] px-6 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-xl font-bold text-slate-900 mb-1">Request an AMC Proposal</h3>
                <p className="text-xs text-slate-500 mb-2">Fill out your details and our team will get back to you with a customized proposal.</p>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-600">Building / Society Name</label>
                    <input
                      type="text"
                      value={form.societyName}
                      onChange={(e) => setForm({ ...form, societyName: e.target.value })}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]"
                      placeholder="e.g. Emerald Apartments"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-600">AMC Plan Interest</label>
                  <select
                    value={form.serviceInterest}
                    onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]"
                  >
                    <option value="Essential AMC Plan">Essential AMC Plan</option>
                    <option value="Standard AMC Plan">Standard AMC Plan</option>
                    <option value="Premium AMC Plan">Premium AMC Plan</option>
                    <option value="Not Sure Yet">Not Sure Yet / General Inquiry</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-600">Message / Requirement Details *</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008060] focus:ring-1 focus:ring-[#008060]"
                    placeholder="Describe your building and maintenance requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 bg-[#008060] hover:bg-[#00664d] text-sm font-bold text-white py-3.5 rounded-xl shadow-sm disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-4" />}
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
