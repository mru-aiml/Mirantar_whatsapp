# MIRANTAR | Moving Forward. Always.

Premium private Ertiga tours and cab service from Pune, Maharashtra.
Static React SPA (Vite + React Router). No backend, no database, no accounts,
no online payments: visitors send a booking **enquiry via WhatsApp** (or the
enquiry form, which opens WhatsApp pre-filled), and Mirantar confirms
availability and shares a personalized quotation manually.

## Control panels (change the business without touching components)

| File | Controls |
| ---- | -------- |
| `src/config/businessConfig.js` | Phone / WhatsApp number, name, tagline, city, website, base location, vehicle, logo |
| `src/config/tourConfig.js` | Categories, default passenger limit, shared notes |
| `src/data/tours.js` | All tour records (titles, categories, descriptions, routes, highlights) |
| `src/data/ganpatiPackages.js` | Ganpati package names, temples, routes, descriptions |
| `src/data/images.js` | Every image path on the site |

Internal fare figures are retained in the central fare configuration
(`src/config/` + `src/utils/`) for included-distance resolution only.
They are **not displayed** on the public website: fares change frequently,
so every journey is quoted personally on enquiry.

## Phone / WhatsApp number

Edit `phone` and `whatsapp` in `src/config/businessConfig.js`
(digits only, with country code), then rebuild. The navbar phone/WhatsApp
icon buttons, footer, floating WhatsApp button, booking forms and CTAs all
read from this single source. The WhatsApp link uses the pre-filled message
"Hello Mirantar, I would like to enquire about your travel services."

## Routes

`/` Home · `/tours` · `/tours/:slug` · `/ganpati-special` ·
`/vehicle` · `/about` · `/contact` · `/custom-trip` · `/quote` ·
`/join-us` · `/reviews`

Legacy `/pricing` redirects to `/tours` so existing external links do not break.

## Tour cards and detail pages

Cards show "Custom Quote Available — Contact us for the latest quotation."
with View Details and Enquire buttons. Detail pages show a
"Request Your Custom Travel Quote" section linking to the enquiry form
(`#book`) and WhatsApp quick enquiry. Submitting the enquiry form does not
confirm a booking; Mirantar confirms availability manually.

## Images

`public/images/` — logo, hero, one file per tour, vehicle. Update paths only
in `src/data/images.js`. Failed images fall back via `SafeImage`.

## Run locally

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm run preview  # preview the production build
```

## Remaining TODOs

- [ ] Replace SVG placeholders with real destination photography where noted in `src/data/images.js`.
- [ ] Confirm the "defined service area" wording for Pune pickup/drop.
- [ ] Optional: connect Google Maps/Mapbox later for live distance measurement.
