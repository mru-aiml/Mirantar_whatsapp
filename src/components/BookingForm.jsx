import { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { TOURS } from '../data/tours.js';
import { GANPATI_PACKAGES } from '../data/ganpati.js';
import { tourConfig } from '../config/tourConfig.js';
import { buildBookingMessage, createWhatsAppLink, isValidIndianMobile, isFutureOrToday, todayISO } from '../utils/whatsapp.js';

export default function BookingForm({ presetTour = '', ganpatiPkg = null, tourPricing = null, compact = false }) {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    tour: presetTour || '',
    date: '',
    passengers: '',
    pickup: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);

  const tourOptions = useMemo(() => {
    const base = TOURS.map((t) => t.name);
    const gp = GANPATI_PACKAGES.map((p) => `${p.name} (${p.temples})`);
    const set = new Set([...(presetTour ? [presetTour] : []), ...gp, ...base]);
    return Array.from(set);
  }, [presetTour]);

  const includedSource = ganpatiPkg ?? tourPricing;
  const distanceInfo = includedSource?.includedKm
    ? `Includes up to ${includedSource.includedKm} km`
    : '';

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    if (touched) validate({ ...form, [key]: value });
  }

  function validate(f = form) {
    const e = {};
    if (!f.name.trim()) e.name = 'Please enter your full name.';
    if (!isValidIndianMobile(f.mobile)) e.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    if (!f.tour) e.tour = 'Please select a tour / package.';
    if (!f.date) e.date = 'Please choose a travel date.';
    else if (!isFutureOrToday(f.date)) e.date = 'Travel date cannot be in the past.';
    const n = Number(f.passengers);
    if (!f.passengers || !Number.isInteger(n) || n < 1 || n > tourConfig.defaultMaxPassengers) e.passengers = `Passengers must be between 1 and ${tourConfig.defaultMaxPassengers}.`;
    if (!f.pickup.trim()) e.pickup = 'Please enter your pickup location.';
    setErrors(e);
    return e;
  }

  function onSubmit(ev) {
    ev.preventDefault();
    setTouched(true);
    const e = validate();
    if (Object.keys(e).length) {
      const first = document.querySelector('[data-error="true"]');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const msg = buildBookingMessage({
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      tour: form.tour,
      date: form.date,
      passengers: form.passengers,
      pickup: form.pickup.trim(),
      distanceInfo,
      message: form.message,
    });
    window.open(createWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  }

  const field = (key, label, input) => (
    <div>
      <label className="label" htmlFor={`bf-${key}`}>
        {label} {['name', 'mobile', 'tour', 'date', 'passengers', 'pickup'].includes(key) && <span className="text-gold-600">*</span>}
      </label>
      {input}
      {touched && errors[key] && (
        <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors[key]}</p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="card scroll-mt-28 p-5 sm:p-7" id="book" aria-label="Tour booking enquiry form">
      <h3 className="font-display text-2xl font-semibold text-navy">Request a Quote</h3>
      <p className="mt-1 text-sm text-slate-600">
        Submit your travel requirements to receive a personalized quotation. Our team will contact you to confirm availability and pricing.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {field('name', 'Full Name',
          <input id="bf-name" data-error={!!errors.name} className="input" placeholder="e.g. Priya Deshmukh" value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />)}
        {field('mobile', 'Mobile Number',
          <input id="bf-mobile" data-error={!!errors.mobile} className="input" placeholder="10-digit mobile number" value={form.mobile} onChange={(e) => set('mobile', e.target.value)} inputMode="tel" autoComplete="tel" />)}
        {field('tour', 'Tour / Package',
          <select id="bf-tour" data-error={!!errors.tour} className="input" value={form.tour} onChange={(e) => set('tour', e.target.value)}>
            <option value="">Select a tour…</option>
            {tourOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>)}
        {field('date', 'Travel Date',
          <input id="bf-date" data-error={!!errors.date} className="input" type="date" min={todayISO()} value={form.date} onChange={(e) => set('date', e.target.value)} />)}
        {field('passengers', `Number of Passengers (1–${tourConfig.defaultMaxPassengers})`,
          <input id="bf-passengers" data-error={!!errors.passengers} className="input" type="number" min="1" max={tourConfig.defaultMaxPassengers} placeholder="e.g. 4" value={form.passengers} onChange={(e) => set('passengers', e.target.value)} />)}
        {field('pickup', 'Pickup Location',
          <input id="bf-pickup" data-error={!!errors.pickup} className="input" placeholder="e.g. Kothrud, Pune" value={form.pickup} onChange={(e) => set('pickup', e.target.value)} autoComplete="street-address" />)}
      </div>
      <div className="mt-4">
        <label className="label" htmlFor="bf-message">Additional Message <span className="font-normal text-slate-400">(optional)</span></label>
        <textarea id="bf-message" className="input min-h-[96px] resize-y" placeholder="Temple timings, senior citizens, extra stops…" value={form.message} onChange={(e) => set('message', e.target.value)} />
      </div>
      <div className="mt-4 rounded-xl border border-gold/40 bg-gold-50 p-4 text-sm leading-relaxed text-slate-600">
        <strong className="text-navy">Personalized quotation:</strong> submit your travel requirements to receive a personalized quotation. Our team will contact you to confirm availability and pricing.
        <span className="block text-xs text-slate-500 mt-1">Toll, parking and halting charges, wherever applicable, are payable separately by the passenger.</span>
      </div>
      <button type="submit" className="btn-gold mt-5 w-full !py-3.5 text-base">
        <MessageCircle size={19} /> Request a Quote
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        Submitting this enquiry does not confirm a booking. This opens WhatsApp with a pre-filled <strong>enquiry</strong> — your booking is confirmed only after Mirantar replies and confirms availability.
      </p>
    </form>
  );
}
