// ===========================================================
// errorBoxDataHandler.js — Error Display Handler
// -----------------------------------------------------------
// Responsibilities:
//   - Displays and clears validation errors gracefully.
//   - Uses CSS class toggling for styling (no inline styles).
// ===========================================================

import { DOM } from "../dom/domElements.js";

export function showError(message) {
  if (!DOM.errorBox) return;
  DOM.errorBox.textContent = message;
  DOM.errorBox.classList.add("show");
}

export function clearError() {
  if (!DOM.errorBox) return;
  DOM.errorBox.textContent = "";
  DOM.errorBox.classList.remove("show");
}
