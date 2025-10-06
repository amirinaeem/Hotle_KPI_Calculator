// ===========================================================
// resultOutputController.js — Output Rendering Controller
// -----------------------------------------------------------
// Updates output fields via cached DOM references.
// ===========================================================

import { DOM } from "../dom/domElements.js";
import { formatCurrency, formatPercentage } from "../services/resultValidation.js";

export function updateOutput(result) {
  DOM.outputs.occupancy.textContent = formatPercentage(result.occupancy);
  DOM.outputs.adr.textContent = formatCurrency(result.adr);
  DOM.outputs.revpar.textContent = formatCurrency(result.revpar);
}
