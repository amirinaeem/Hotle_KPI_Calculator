// ===========================================================
// resultValidation.js — Formatting Utilities
// -----------------------------------------------------------
// Formats numbers into readable currency and percentages.
// ===========================================================

export function formatCurrency(value) {
  if (!isFinite(value) || value < 0) return "N/A";
  return `$${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPercentage(value) {
  if (!isFinite(value)) return "N/A";
  return `${value.toFixed(2)}%`;
}
