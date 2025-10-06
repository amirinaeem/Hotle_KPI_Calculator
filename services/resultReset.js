// ===========================================================
// resultReset.js — Reset Handler
// -----------------------------------------------------------
// Ensures N/A state is displayed when validation fails.
// ===========================================================

import { DOM } from "../dom/domElements.js";

export function resetResults() {
  if (!DOM.outputs) return;
  DOM.outputs.occupancy.textContent = "N/A";
  DOM.outputs.adr.textContent = "N/A";
  DOM.outputs.revpar.textContent = "N/A";
}
