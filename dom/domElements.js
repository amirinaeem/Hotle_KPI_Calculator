// ===========================================================
// domElements.js — Centralized DOM Mapping Layer
// -----------------------------------------------------------
// Responsibilities:
//   - Loads HTML partials (inputs, outputs, error box).
//   - Exposes cached references for all key DOM nodes.
//   - Prevents redundant lookups across modules.
// ===========================================================

function fetchSync(path) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", path, false);
  xhr.send();
  return xhr.status === 200 ? xhr.responseText : "";
}

const sections = {
  input: document.getElementById("input-section"),
  output: document.getElementById("output-section"),
  error: document.getElementById("error-section"),
};

// Inject HTML partials
sections.input.innerHTML = fetchSync("input/input.html");
sections.output.innerHTML = fetchSync("output/output.html");
sections.error.innerHTML = fetchSync("errorBox/errorBox.html");

// Expose stable references
export const DOM = {
  inputs: {
    available: document.getElementById("roomsAvailable"),
    sold: document.getElementById("roomsSold"),
    revenue: document.getElementById("roomRevenue"),
  },
  outputs: {
    occupancy: document.getElementById("occupancy"),
    adr: document.getElementById("adr"),
    revpar: document.getElementById("revpar"),
  },
  errorBox: document.getElementById("errorBox"),
};
