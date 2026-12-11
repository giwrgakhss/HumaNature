"use strict";

(() => {
  const stage = document.getElementById("hero-map-stage");
  const container = document.getElementById("hero-map-pins");
  const tooltip = document.getElementById("hero-map-tooltip");
  if (!stage || !container || !tooltip) return;

  const trips = Array.isArray(window.HUMANATURE_TRIPS) ? window.HUMANATURE_TRIPS : [];
  // Projected coordinates in the same 600 x 600 viewBox as greece-map.svg.
  const positions = {
  "Attica": [
    287.51,
    323.56
  ],
  "Central Greece": [
    208.4,
    274.92
  ],
  "Peloponnese": [
    196.51,
    365.36
  ],
  "Thessaly": [
    191.75,
    204.24
  ],
  "Epirus": [
    116.21,
    199.68
  ],
  "Macedonia": [
    241.12,
    106.2
  ],
  "Thrace": [
    391.0,
    86.44
  ],
  "Ionian Islands": [
    98.96,
    306.84
  ],
  "Aegean Islands": [
    392.19,
    394.24
  ],
  "Crete": [
    358.88,
    535.6
  ]
};
  const pins = [];
  let active = null;

  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    const scale = Math.min(w, h) / 600;
    const dx = (w - 600 * scale) / 2;
    const dy = (h - 600 * scale) / 2;
    for (const {link, point} of pins) {
      link.style.left = `${dx + point[0] * scale}px`;
      link.style.top = `${dy + point[1] * scale}px`;
    }
    if (active) showTooltip(active);
  }

  function showTooltip(pin) {
    active = pin;
    const region = document.createElement("span");
    region.className = "region-pin-region";
    region.textContent = pin.region;
    const preview = document.createElement("span");
    preview.className = "region-pin-preview";
    preview.textContent = pin.preview;
    tooltip.replaceChildren(region, preview);
    tooltip.hidden = false;
    const x = pin.link.offsetLeft;
    const y = pin.link.offsetTop;
    const width = tooltip.offsetWidth, height = tooltip.offsetHeight;
    const left = Math.max(2, Math.min(x - width / 2, stage.clientWidth - width - 2));
    const above = y - pin.link.offsetHeight - height - 8;
    const top = above >= 2 ? above : Math.min(y + 8, stage.clientHeight - height - 2);
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.max(2, top)}px`;
  }

  function hideTooltip(pin) {
    if (active === pin) {
      active = null;
      tooltip.hidden = true;
    }
  }

  for (const [region, point] of Object.entries(positions)) {
    const matches = trips.filter(trip => trip.region === region);
    const count = matches.length;
    const preview = count ? `${matches[0].title}${count > 1 ? ` & ${count - 1} more` : ""} in ${region}` : `No adventures in ${region} yet`;
    const link = document.createElement("a");
    link.className = "region-pin";
    link.href = `all-adventures.html?region=${encodeURIComponent(region)}`;
    link.setAttribute("aria-label", `${region}: ${count} adventures. ${preview}.`);
    link.innerHTML = `<svg viewBox="0 0 28 34" aria-hidden="true"><path d="M14 32C11 27 2 17 2 13A12 12 0 0 1 26 13C26 17 17 27 14 32Z" fill="currentColor" stroke="#f4f0e8" stroke-width="1.2"/><circle cx="14" cy="13" r="4.2" fill="#f4f0e8"/></svg>`;
    const pin = {link, point, region, preview};
    pins.push(pin);
    link.addEventListener("mouseenter", () => showTooltip(pin));
    link.addEventListener("mouseleave", () => { if (document.activeElement !== link) hideTooltip(pin); });
    link.addEventListener("focus", () => showTooltip(pin));
    link.addEventListener("blur", () => hideTooltip(pin));
    link.addEventListener("keydown", event => { if (event.key === "Escape") hideTooltip(pin); });
    container.append(link);
  }
  layout();
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(layout).observe(stage);
  else window.addEventListener("resize", layout);
})();
