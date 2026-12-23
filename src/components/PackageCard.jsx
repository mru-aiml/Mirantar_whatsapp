import { Link } from 'react-router-dom';
import { Users, MapPin, MessageCircle, ArrowRight, Clock, Route } from 'lucide-react';
import { tourImages } from '../data/images.js';
import SafeImage from './SafeImage.jsx';
import { businessConfig } from '../config/businessConfig.js';

/*
 * Ganpati package card. No fares are displayed; visitors request
 * a personalized quotation through the enquiry form.
 */
export default function PackageCard({ pkg }) {
  return (
    <article className="card card-hover img-zoom flex flex-col reveal">
      <div className="relative aspect-[16/9] overflow-hidden">
        <SafeImage src={tourImages.ashtavinayak} alt={`${pkg.name} Ashtavinayak temple with Mirantar`} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="bg-navy p-5 text-white">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-200">Ganpati Special 2026</p>
        <h3 className="mt-1 font-display text-2xl font-semibold">{pkg.name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80"><MapPin size={14} className="text-gold-200" />{pkg.temples}</p>
        {pkg.tag && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-100">
            <Clock size={13} /> {pkg.tag}
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="rounded-xl bg-cream p-4 text-sm">
          <p className="text-base font-bold text-navy">Custom Quote Available</p>
          <p className="text-xs text-slate-500 mt-1">Contact us for the latest quotation for your journey.</p>
          <div className="mt-3 border-t border-slate-200 pt-3 space-y-1.5">
            <div className="flex items-center justify-between font-semibold text-navy">
              <span className="inline-flex items-center gap-1.5"><Route size={14} className="text-gold-600" /> Distance Included</span>
              <span>Up to {pkg.includedKm} km</span>
            </div>
          </div>
        </div>
        <details className="rounded-xl border border-slate-100 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
          <summary className="cursor-pointer font-semibold text-navy">How the distance limit works</summary>
          <p className="mt-2">This journey includes up to {pkg.includedKm} km. Additional distance, if required, will be quoted separately.</p>
          <p className="mt-1.5">Measured on the vehicle&apos;s total journey from its base in {businessConfig.baseLocation.city}.</p>
        </details>
        <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-600"><Users size={14} className="text-gold-600" />{pkg.capacity}</p>
        <p className="text-sm leading-relaxed text-slate-600">{pkg.note}</p>
        <div className="mt-auto flex gap-2 pt-2">
          <Link to={`/ganpati-special/${pkg.slug}#book`} className="btn-outline-navy flex-1 !px-4 !py-2.5 text-sm">View Details <ArrowRight size={15} /></Link>
          <Link to={`/ganpati-special/${pkg.slug}#book`} className="btn-navy flex-1 !px-4 !py-2.5 text-sm" aria-label={`Enquire about ${pkg.name}`}><MessageCircle size={15} /> Enquire</Link>
        </div>
      </div>
    </article>
  );
}
