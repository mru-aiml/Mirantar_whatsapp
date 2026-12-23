import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/site.js';
import { businessConfig } from '../config/businessConfig.js';
import { createWhatsAppLink, getCallLink } from '../utils/whatsapp.js';
import { PhoneIcon, WhatsAppIcon } from './BrandIcons.jsx';

const ENQUIRY_MESSAGE = 'Hello Mirantar, I would like to enquire about your travel services.';

function Logo({ compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Mirantar home">
      <img
        src={businessConfig.logoPath}
        alt="MIRANTAR logo"
        className={`${compact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'} rounded-full object-cover bg-white`}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <span className="leading-none">
        <span className="block font-display text-lg sm:text-xl font-bold tracking-[0.18em] text-white">
          MIRANTAR
        </span>
        <span className="mt-1 hidden sm:block text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-200">
          Moving Forward. Always.
        </span>
      </span>
    </Link>
  );
}

function ContactIcons({ className = '' }) {
  const whatsappLink = createWhatsAppLink(ENQUIRY_MESSAGE);
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a
        href={getCallLink()}
        title="Call Mirantar"
        aria-label="Call Mirantar"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-gold-200 transition hover:bg-gold hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <PhoneIcon size={16} />
      </a>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        title="Chat with Mirantar on WhatsApp"
        aria-label="Chat with Mirantar on WhatsApp"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
      >
        <WhatsAppIcon size={18} />
      </a>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open ]);

  const bookLink = createWhatsAppLink(ENQUIRY_MESSAGE);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-navy-950/95 shadow-card backdrop-blur py-2' : 'bg-gradient-to-b from-navy-950/90 to-navy-950/40 py-3 sm:py-4'
        }`}
      >
        <nav className="container-x flex items-center justify-between gap-3 sm:gap-4" aria-label="Primary">
          <Logo compact={scrolled} />
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-white/15 text-gold-200' : 'text-white/85 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <span className="mx-1 h-5 w-px bg-white/20" aria-hidden="true" />
            <NavLink to="/reviews" className={({ isActive }) => `rounded-full px-3 py-2 text-xs font-semibold transition-colors ${isActive ? 'bg-white/15 text-gold-200' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}>Reviews</NavLink>
            <NavLink to="/join-us" className={({ isActive }) => `rounded-full px-3 py-2 text-xs font-semibold transition-colors ${isActive ? 'bg-white/15 text-gold-200' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}>Join Us</NavLink>
          </div>
          <ContactIcons className="hidden lg:flex" />
          <div className="flex lg:hidden items-center gap-2">
            <ContactIcons />
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile nav drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="absolute inset-0 bg-navy-950/60" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-navy-900 p-6 pt-24 text-white shadow-card">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-white/15 text-gold-200' : 'text-white/90 hover:bg-white/10'}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <NavLink
                to="/custom-trip"
                className="rounded-xl px-4 py-3 text-base font-semibold text-white/90 hover:bg-white/10"
              >
                Custom Trip / Get a Quote
              </NavLink>
              <NavLink
                to="/reviews"
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-white/15 text-gold-200' : 'text-white/90 hover:bg-white/10'}`
                }
              >
                Reviews
              </NavLink>
              <NavLink
                to="/join-us"
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-white/15 text-gold-200' : 'text-white/90 hover:bg-white/10'}`
                }
              >
                Join Us
              </NavLink>
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-6">
              <a href={bookLink} target="_blank" rel="noreferrer" title="Chat with Mirantar on WhatsApp" aria-label="Chat with Mirantar on WhatsApp" className="btn-gold w-full">
                <WhatsAppIcon size={18} /> Chat on WhatsApp
              </a>
              <a href={getCallLink()} title="Call Mirantar" aria-label="Call Mirantar" className="btn-outline w-full">
                <PhoneIcon size={16} /> Call Mirantar
              </a>
              <p className="text-center text-[11px] uppercase tracking-[0.25em] text-white/50">{businessConfig.tagline}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
