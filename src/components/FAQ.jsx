import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQS = [
  { q: 'How are fares calculated?', a: 'Every journey is different. Our travel quotations are based on your destination, travel date, pickup location, itinerary and specific requirements. Contact Mirantar to receive the latest fare for your journey.' },
  { q: 'What is included in the package?', a: 'Vehicle, fuel and professional driver are included.' },
  { q: 'Is toll included?', a: 'Toll charges are payable separately wherever applicable.' },
  { q: 'Are parking charges included?', a: 'Parking charges are payable separately wherever applicable.' },
  { q: 'Are halting/night-stay charges included?', a: 'Halting or night-stay charges are payable separately wherever applicable.' },
  { q: 'How many passengers can travel?', a: 'The Ertiga is suitable for up to 6 passengers.' },
  {
    q: 'How does the distance limit work?',
    a: 'Each package includes a defined travel distance. If the total vehicle journey exceeds that limit, any additional distance will be quoted separately by Mirantar.',
  },
  { q: 'How do I book?', a: 'Send us your trip details through the enquiry form or on WhatsApp. Mirantar will manually confirm availability and share a personalized quotation. Submitting an enquiry does not confirm a booking.' },
  { q: 'Can I plan a custom trip?', a: 'Yes. Use the Custom Trip form to request a personalized quotation.' },
];

export default function FAQ({ items = FAQS }) {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white shadow-soft reveal">
      {items.map((f, i) => {
        const open = openIdx === i;
        return (
          <div key={f.q}>
            <button
              className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left"
              onClick={() => setOpenIdx(open ? -1 : i)}
              aria-expanded={open}
            >
              <span className="text-sm sm:text-base font-semibold text-navy">{f.q}</span>
              <ChevronDown size={18} className={`shrink-0 text-gold-600 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && <p className="px-5 sm:px-6 pb-5 text-sm leading-relaxed text-slate-600">{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
