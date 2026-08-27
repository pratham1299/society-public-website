import { MapPin, Phone, Mail, Clock } from 'lucide-react';

interface ContactInfoCardsProps {
  contact: any;
}

export function ContactInfoCards({ contact }: ContactInfoCardsProps) {
  const address = contact?.address || '123, Business Park, Jaipur, Rajasthan - 302001, India';
  const phone = contact?.phone || '+91 98765 43210';
  const secondaryPhone = contact?.secondaryPhone;
  const email = contact?.email || 'info@theurbanbuildcare.in';
  const secondaryEmail = contact?.secondaryEmail;
  const workingHoursLine1 = contact?.workingHoursLine1 || 'Monday - Saturday: 9:00 AM - 6:00 PM';
  const workingHoursLine2 = contact?.workingHoursLine2 || 'Sunday: Closed';

  const cards = [
    { icon: MapPin, title: 'Our Office', lines: [address] },
    { icon: Phone, title: 'Phone', lines: [phone, secondaryPhone].filter(Boolean) },
    { icon: Mail, title: 'Email', lines: [email, secondaryEmail].filter(Boolean) },
    { icon: Clock, title: 'Working Hours', lines: [workingHoursLine1, workingHoursLine2].filter(Boolean) },
  ];

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-1.5">Get In Touch</h2>
      <div className="w-10 h-1 bg-[#008060] rounded-full mb-6" />
      <div className="flex flex-col gap-4">
        {cards.map((card) => (
          <div key={card.title} className="flex items-start gap-4 rounded-xl border border-slate-200 p-4">
            <div className="size-11 rounded-full bg-emerald-50 flex items-center justify-center text-[#008060] shrink-0">
              <card.icon className="size-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">{card.title}</h3>
              {card.lines.map((line, i) => (
                <p key={i} className="text-xs text-slate-600 leading-relaxed">{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
