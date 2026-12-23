import { Map, MessageCircle, FileText, BadgeCheck, Car } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';

/*
 * "How Booking Works" - enquiry flow.
 * Submitting an enquiry never auto-confirms a booking.
 */
export default function BookingSteps() {
  const steps = [
    { icon: Map, title: 'Choose your trip', text: 'Select a tour or request a custom itinerary.' },
    { icon: MessageCircle, title: 'Send an enquiry', text: 'Share your travel details through the form or on WhatsApp.' },
    { icon: FileText, title: 'Receive a quotation', text: 'Mirantar shares a personalized quotation for your journey.' },
    { icon: BadgeCheck, title: 'Confirm with Mirantar', text: 'Mirantar confirms availability and your final travel plan.' },
    { icon: Car, title: 'Enjoy your journey', text: 'Travel in a private Ertiga with a professional driver.' },
  ];

  return (
    <section aria-label="How booking works">
      <SectionHeader
        eyebrow="Simple & transparent"
        title="How Booking Works"
        sub="Five clear steps — no apps, no accounts, no surprises."
      />
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s, i) => (
          <li key={s.title} className="card card-hover relative p-5 reveal">
            <span
              className="absolute right-4 top-4 font-display text-3xl font-bold text-navy/10"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-gold-200">
              <s.icon size={20} />
            </span>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-600">
              Step {i + 1}
            </p>
            <h3 className="mt-1 font-display text-base font-semibold leading-snug text-navy">
              {s.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-center text-xs text-slate-500">
        Enquiries on WhatsApp · Confirmed manually by Mirantar
      </p>
    </section>
  );
}
