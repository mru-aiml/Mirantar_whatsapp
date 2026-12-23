/*
 * MIRANTAR TOUR CONTROL PANEL
 * Category lists and shared tour settings. Included-distance
 * settings live in pricingConfig.js; package details live in
 * src/data/ganpatiPackages.js. No fares are stored in the frontend.
 */

export const tourConfig = {
  categories: [
    'Religious & Spiritual',
    'Hill Stations & Nature',
    'Heritage & Forts',
    'Outstation',
    'Local Packages',
    'Custom Trips',
  ],

  defaultMaxPassengers: 6,

  // Shared note shown under package / tour details site-wide.
  fareNote:
    'Quotations cover vehicle, fuel and professional driver. Toll, parking and halting charges, wherever applicable, are payable separately by the passenger.',

  // Shown wherever distance-based travel is explained.
  distanceNote:
    'The included distance is measured on the vehicle’s total journey starting from its base location in Pune. Additional distance beyond the included limit, if required, will be quoted separately.',
};
