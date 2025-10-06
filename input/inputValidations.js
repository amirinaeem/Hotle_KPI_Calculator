// ===========================================================
// inputValidations.js — Input Handling & Validation
// -----------------------------------------------------------
// Responsibilities:
//   - Sanitizes and validates user inputs.
//   - Calls computation + output services only if valid.
//   - Resets output to N/A on validation failure.
// ===========================================================

import { DOM } from "../dom/domElements.js";
import { computeKPIs } from "../services/coreService.js";
import { updateOutput } from "../output/resultOutputController.js";
import { showError, clearError } from "../errorBox/errorBoxDataHandler.js";
import { resetResults } from "../services/resultReset.js";

function sanitizeNumber(value) {
  const num = parseFloat(value);
  return isNaN(num) ? 0 : num;
}

const resultCache = new Map();

function validateAndCompute() {
  clearError();

  const available = sanitizeNumber(DOM.inputs.available.value);
  const sold = sanitizeNumber(DOM.inputs.sold.value);
  const revenue = sanitizeNumber(DOM.inputs.revenue.value);

  const key = `${available}-${sold}-${revenue}`;
  if (resultCache.has(key)) return updateOutput(resultCache.get(key));

  // --- validation logic
  switch (true) {
    case available < 0 || sold < 0 || revenue < 0:
      resetResults();
      return showError("Values cannot be negative.");

    case sold > available:
      resetResults();
      return showError("Rooms Sold cannot exceed Total Rooms Available.");

    case available === 0:
      resetResults();
      return showError("Total Rooms Available cannot be 0.");

    case sold === 0 && revenue > 0:
      resetResults();
      return showError("You cannot have revenue when no rooms were sold.");

    default:
      const result = computeKPIs(available, sold, revenue);
      resultCache.set(key, result);
      updateOutput(result);
  }
}

// Debounced listener for performance
let debounce;
Object.values(DOM.inputs).forEach((input) =>
  input.addEventListener("input", () => {
    clearTimeout(debounce);
    debounce = setTimeout(validateAndCompute, 150);
  })
);
