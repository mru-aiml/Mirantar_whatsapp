import { pricingConfig } from '../config/pricingConfig.js';

/*
 * Tour distance helpers.
 * No fares are stored in the frontend; quotations are personalized
 * and shared on enquiry. Included-distance data is resolved here
 * from the central configuration.
 */
function clampNonNegative(n, fallback = 0) {
  const v = Number(n);
  if (!Number.isFinite(v) || v < 0) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`[tour-config] Invalid non-negative value: ${n}. Using ${fallback}.`);
    }
    return fallback;
  }
  return v;
}

export function getPackagePricing(pricingKey) {
  const entry = pricingConfig.packages?.[pricingKey];
  const includedKm = clampNonNegative(
    entry?.includedKm ?? pricingConfig.distance?.defaultIncludedKm ?? 200,
  );
  return {
    includedKm,
    enabled: entry?.enabled !== false,
  };
}

export function getTourPricing(tourKey) {
  const entry = tourKey ? pricingConfig.tours?.[tourKey] : undefined;
  if (!entry) {
    return {
      includedKm: clampNonNegative(pricingConfig.distance?.defaultIncludedKm ?? 200),
      tripType: 'outstation',
      includedHours: null,
      oneWay: false,
    };
  }
  return {
    includedKm: clampNonNegative(
      entry.includedKm ?? pricingConfig.distance?.defaultIncludedKm ?? 200,
    ),
    tripType: entry.tripType || 'outstation',
    includedHours: entry.includedHours ?? null,
    oneWay: entry.oneWay === true,
  };
}

export function distancePolicyText(includedKm) {
  return `This journey includes up to ${includedKm} km. Additional distance, if required, will be quoted separately.`;
}

/** Dev-time sanity checks: unique package IDs, config entry present. */
export function validatePackages(packages) {
  if (process.env.NODE_ENV === 'production') return;
  const seen = new Set();
  (packages || []).forEach((p) => {
    if (!p.id) console.warn('[tour-config] Package missing id:', p);
    if (seen.has(p.id)) console.warn(`[tour-config] Duplicate package id: ${p.id}`);
    seen.add(p.id);
    if (p.pricingKey && pricingConfig.packages?.[p.pricingKey] === undefined) {
      console.warn(`[tour-config] No entry for key: ${p.pricingKey}`);
    }
  });
}
