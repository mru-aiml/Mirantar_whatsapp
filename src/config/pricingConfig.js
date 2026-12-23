/*
 * MIRANTAR TOUR DISTANCE CONFIGURATION
 * Included-distance and tour-type settings only. No fares are stored
 * in the frontend — quotations are personalized and shared on enquiry.
 */

export const pricingConfig = {
  distance: {
    defaultIncludedKm: 200,
  },

  packages: {
    puneGanpatiCircuit: { includedKm: 180, enabled: true },
    vighnahartaYatra: { includedKm: 260, enabled: true },
    moryaDarshan: { includedKm: 250, enabled: true },
    konkanGanpatiYatra: { includedKm: 300, enabled: true },
    mahaAshtavinayakDayYatra: { includedKm: 350, enabled: true },
  },

  tours: {
    // Local packages
    halfDayLocal: { includedKm: 60, includedHours: 6, tripType: 'local', enabled: true },
    fullDayLocal: { includedKm: 120, includedHours: 8, tripType: 'local', enabled: true },
    extendedLocal: { includedKm: 250, includedHours: 12, tripType: 'local', enabled: true },

    // Outstation routes
    puneMumbaiOneWay: { includedKm: 0, tripType: 'outstation one-way', oneWay: true, enabled: true },
    puneMumbaiRoundTrip: { includedKm: 300, tripType: 'outstation', enabled: true },
    puneLonavala: { includedKm: 300, tripType: 'outstation', enabled: true },
    puneBhimashankar: { includedKm: 300, tripType: 'outstation', enabled: true },
    puneMahabaleshwar: { includedKm: 300, tripType: 'outstation', enabled: true },
    puneShirdi: { includedKm: 400, tripType: 'outstation', enabled: true },
    puneGoa: { includedKm: 1000, tripType: 'outstation', enabled: true },
    puneTrimbakeshwar: { includedKm: 500, tripType: 'outstation', enabled: true },
    puneTuljapur: { includedKm: 600, tripType: 'outstation', enabled: true },
    punePandharpur: { includedKm: 500, tripType: 'outstation', enabled: true },
    puneAkkalkot: { includedKm: 650, tripType: 'outstation', enabled: true },
    puneSolapur: { includedKm: 500, tripType: 'outstation', enabled: true },
    puneKolhapur: { includedKm: 500, tripType: 'outstation', enabled: true },
    puneSatara: { includedKm: 300, tripType: 'outstation', enabled: true },

    // Other tours (distance settings only)
    puneHeritage: { includedKm: 80, tripType: 'local', enabled: true },
    sinhagadKhadakwasla: { includedKm: 100, tripType: 'outstation', enabled: true },
    mulshiTamhini: { includedKm: 150, tripType: 'outstation', enabled: true },
    jejuriDarshan: { includedKm: 150, tripType: 'outstation', enabled: true },
    bhuleshwarJejuri: { includedKm: 150, tripType: 'outstation', enabled: true },
    raigadFort: { includedKm: 260, tripType: 'outstation', enabled: true },
    matheran: { includedKm: 200, tripType: 'outstation', enabled: true },
    bhandardara: { includedKm: 200, tripType: 'outstation', enabled: true },
    pratapgad: { includedKm: 200, tripType: 'outstation', enabled: true },
    shivneri: { includedKm: 200, tripType: 'outstation', enabled: true },
    ajantaEllora: { includedKm: 200, tripType: 'outstation', enabled: true },
    alandiDehu: { includedKm: 200, tripType: 'local', enabled: true },
    ashtavinayak: { includedKm: 200, tripType: 'outstation', enabled: true },
  },
};
