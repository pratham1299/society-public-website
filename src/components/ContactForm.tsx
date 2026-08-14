import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, MessageSquare } from 'lucide-react';

interface ContactFormProps {
  contact: any;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export function ContactForm({ contact }: ContactFormProps) {
  const title = contact?.title || 'Reach Out to Our Platform Team';
  const subtitle =
    contact?.subtitle ||
    'Have questions or want a tailored walkthrough of Enviro Integrated Facility & Society Management? We are here to help.';
  const email = contact?.email || 'contact@enviroindia.in';
  const phone = contact?.phone || '0806 9191 910';
  const address =
    contact?.address ||
    'Vatika City Centre 5th Floor, Tower A, Sector 83, Vatika India Next, Gurugram - 122012, India';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    societyName: '',
    serviceInterest: 'Operations & Maintenance',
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
        setForm({
          name: '',
          email: '',
          phone: '',
          societyName: '',
          serviceInterest: 'Operations & Maintenance',
          message: '',
        });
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
    <section id="contact" className="py-24 bg-[#070D1E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Info Side */}
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
              CLIENT SERVICE CELL & INQUIRIES
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              {title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300">
              {subtitle}
            </p>

            <div className="mt-10 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Phone className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Client Service Cell (CSC)</p>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="text-base font-bold text-white hover:text-emerald-400">
                    {phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 shrink-0">
                  <MessageSquare className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">WhatsApp Business</p>
                  <a href="https://api.whatsapp.com/send?phone=+918800009776" target="_blank" rel="noreferrer" className="text-base font-bold text-emerald-400 hover:underline">
                    +91 88000 09776
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Mail className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Inquiries & Corporate Email</p>
                  <a href={`mailto:${email}`} className="text-base font-semibold text-white hover:text-emerald-400">
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Corporate Office</p>
                  <p className="text-sm font-medium text-slate-200">{address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="glow-card rounded-3xl p-8 border border-emerald-500/30">
            {submitted ? (
              <div className="text-center py-12 flex flex-col items-center">
                <div className="size-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                  <CheckCircle2 className="size-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">Message Submitted!</h3>
                <p className="mt-2 text-sm text-slate-300 max-w-sm">
                  Thank you for reaching out. Our Client Service Cell representative will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 bg-emerald-600 hover:bg-emerald-500 px-6 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-xl font-bold text-white mb-1">Request Service Demo / Callback</h3>
                <p className="text-xs text-slate-400 mb-2">Fill out your details to receive an instant callback from our CSC team.</p>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="rounded-xl border border-white/10 bg-[#070D1E] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300">Work / Personal Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="rounded-xl border border-white/10 bg-[#070D1E] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="rounded-xl border border-white/10 bg-[#070D1E] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300">Society / Complex Name</label>
                    <input
                      type="text"
                      value={form.societyName}
                      onChange={(e) => setForm({ ...form, societyName: e.target.value })}
                      className="rounded-xl border border-white/10 bg-[#070D1E] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                      placeholder="Vatika City / Grandview"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-300">Service Category Interest</label>
                  <select
                    value={form.serviceInterest}
                    onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#070D1E] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Operations & Maintenance">Operations & Maintenance (Electrical, Lifts, HVAC, DG)</option>
                    <option value="Building Soft Services">Building Soft Services (Housekeeping, Cleaning, Security)</option>
                    <option value="Business & Smart Society Tech">Business Support & Smart Society Tech</option>
                    <option value="General Inquiry">General Inquiry / Quick Recharge Help</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-300">Message / Requirement Details *</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="rounded-xl border border-white/10 bg-[#070D1E] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                    placeholder="Describe your facility management or society setup requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-sm font-bold text-white py-3.5 rounded-xl shadow-[0_0_25px_rgba(16,185,129,0.35)] disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-4" />}
                  Submit Service Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
