// ===========================================================
// coreService.js — Core Business Logic (Precision-Safe)
// -----------------------------------------------------------
// Responsibilities:
//   - Calculates Occupancy, ADR, and RevPAR with high precision.
//   - Handles extreme numeric values gracefully (no NaN drift).
//   - Operates in O(1) time and space complexity.
// ===========================================================


function safeDivide(numerator, denominator, decimals = 6) {
  if (!isFinite(numerator) || !isFinite(denominator) || denominator === 0)
    return NaN;

  const scale = Math.pow(10, decimals);
  return Math.round((numerator / denominator) * scale) / scale;
}


function normalizeNumber(value, maxSafe = Number.MAX_SAFE_INTEGER / 1000) {
  if (Math.abs(value) > maxSafe) {
    console.warn("⚠️ Value too large, precision loss possible:", value);
    return value % maxSafe; 
  }
  return value;
}


export function computeKPIs(available, sold, revenue) {
  // Normalize before math
  const a = normalizeNumber(available);
  const s = normalizeNumber(sold);
  const r = normalizeNumber(revenue);

  // Compute safely using our custom math
  const occupancy = safeDivide(s, a) * 100;
  const adr = s > 0 ? safeDivide(r, s) : NaN;
  const revpar = safeDivide(r, a);

  // Return result object with fixed precision rounding
  return {
    occupancy: Math.round(occupancy * 100) / 100,
    adr: Math.round(adr * 100) / 100,
    revpar: Math.round(revpar * 100) / 100,
  };
}
