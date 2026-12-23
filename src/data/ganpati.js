import { ganpatiPackages, GANPATI_INCLUDED, GANPATI_EXCLUDED } from './ganpatiPackages.js';
import { getPackagePricing, distancePolicyText } from '../utils/pricing.js';

/*
 * Backwards-compatible Ganpati package list.
 * Source data: src/data/ganpatiPackages.js
 * Included distance: resolved from src/config/pricingConfig.js via
 * `pricingKey`. No fares are stored in the frontend.
 */
export const GANPATI_PACKAGES = ganpatiPackages.map((p) => {
  const pricing = getPackagePricing(p.pricingKey);
  return {
    slug: p.slug,
    name: p.name,
    temples: p.temples.join(' + '),
    includedKm: pricing.includedKm,
    enabled: pricing.enabled,
    capacity: `Up to ${p.maxPassengers} passengers`,
    tag: p.tag,
    note: p.climbWarning || p.description,
  };
}).filter((p) => p.enabled);

export { GANPATI_INCLUDED, GANPATI_EXCLUDED, distancePolicyText };

export function getGanpatiBySlug(slug) {
  return GANPATI_PACKAGES.find((p) => p.slug === slug);
}
