"use strict";

(() => {

  const account = window.HumaNatureAccount;

  /* Read destinations */

  const trips = Array.isArray(window.HUMANATURE_TRIPS)

    ? window.HUMANATURE_TRIPS

    : [];

  // The same regional options as the questionnaire and home map.
  const REGIONS = [
    "Attica", "Central Greece", "Peloponnese", "Thessaly", "Epirus",
    "Macedonia", "Thrace", "Ionian Islands", "Aegean Islands", "Crete"
  ];
  const regionParam = new URLSearchParams(window.location.search).get("region");
  const selectedRegion = REGIONS.includes(regionParam) ? regionParam : null;
  const visibleTrips = selectedRegion
    ? trips.filter(trip => trip.region === selectedRegion)
    : trips;

  const COLORS = [

    "color-dibber",
    "color-pink",
    "color-blue",
    "color-green"

  ];

  const TERRAIN_LABELS = {

    flat: "Flat terrain",
    gentle: "Gentle slopes",
    moderate: "Moderate uphill",
    steep: "Steep climbs"

  };

  /* User interface */

  const ui = {

    grid: document.getElementById("catalog-grid"),

    count: document.getElementById("catalog-count"),

    title: document.getElementById("catalog-title"),
    filters: document.getElementById("catalog-region-filters"),

    message: document.getElementById("catalog-message"),

    error: document.getElementById("catalog-error"),

    dialog: document.getElementById("catalog-dialog"),

    dialogClose: document.getElementById("catalog-dialog-close"),

    dialogArt: document.getElementById("catalog-dialog-art"),

    dialogLocation: document.getElementById("catalog-dialog-location"),

    dialogTitle: document.getElementById("catalog-dialog-title"),

    dialogSummary: document.getElementById("catalog-dialog-summary"),

    dialogStats: document.getElementById("catalog-dialog-stats"),

    dialogActivities: document.getElementById("catalog-dialog-activities"),

    dialogEnvironments: document.getElementById("catalog-dialog-environments"),

    dialogDiscoveries: document.getElementById("catalog-dialog-discoveries"),

    dialogHighlights: document.getElementById("catalog-dialog-highlights"),

    dialogSafety: document.getElementById("catalog-dialog-safety")

  };

  /* Helper function */

  function makeElement(tag, className = "", text = "") {

    const element = document.createElement(tag);

    if (className) {

      element.className = className;
    }

    element.textContent = text;

    return element;
  }

  /* Create adventure image */

  function makeVisual(trip, index, eager = false) {

    const color = COLORS[index % COLORS.length];

    const visual = makeElement(

      "div",

      `trip-visual ${color}`

    );

    const image = document.createElement("img");

    const basePath = `assets/images/trips/${trip.id}`;

    /*
      Support both .jpg and .jpeg photographs.

      First try .jpg.
      If it fails, try .jpeg.
      If neither exists, keep the solid color.
    */

    let triedJpeg = false;

    image.alt = trip.title;

    image.loading = eager ? "eager" : "lazy";

    image.addEventListener("error", () => {

      if (!triedJpeg) {

        triedJpeg = true;

        image.src = `${basePath}.jpeg`;

      } else {

        image.remove();
      }

    });

    image.src = `${basePath}.jpg`;

    visual.append(image);

    return visual;
  }

  /* Create adventure metadata */

  function makeMeta(trip) {

    const meta = makeElement(
      "div",
      "trip-meta"
    );

    const values = [

      trip.durationGroup,

      trip.level,

      TERRAIN_LABELS[trip.uphill] || trip.uphill

    ];

    for (const value of values) {

      if (value) {

        meta.append(

          makeElement(
            "span",
            "meta-pill",
            value
          )

        );
      }
    }

    return meta;
  }

  /* Display characteristic tags */

  function renderTags(container, values) {

    container.replaceChildren();

    if (!Array.isArray(values) || !values.length) {

      container.append(

        makeElement(
          "span",
          "matching-empty",
          "More information coming soon."
        )

      );

      return;
    }

    for (const value of values) {

      container.append(

        makeElement(
          "span",
          "matching-tag",
          value
        )

      );
    }
  }

  /* Show adventure details */

  /* Practical information is available only for enriched trips. */
  function renderPracticalInfo(trip) {
    const section = document.getElementById("catalog-dialog-practical");
    const list = document.getElementById("catalog-dialog-practical-list");
    const entries = Array.isArray(trip.practicalInfo) ? trip.practicalInfo : [];

    list.replaceChildren();
    section.hidden = entries.length === 0;

    for (const entry of entries) {
      const row = makeElement("div", "trip-practical-row");
      row.append(
        makeElement("dt", "", entry.label),
        makeElement("dd", "", entry.value)
      );
      list.append(row);
    }
  }

  function showDetails(trip, index) {

    ui.dialogArt.replaceChildren(

      makeVisual(trip, index, true)

    );

    ui.dialogLocation.textContent = trip.location;

    ui.dialogTitle.textContent = trip.title;

    ui.dialogSummary.textContent = trip.summary;

    ui.dialogStats.replaceChildren(

      ...makeMeta(trip).children

    );

    renderTags(
      ui.dialogActivities,
      trip.activities
    );

    renderTags(
      ui.dialogEnvironments,
      trip.environments
    );

    renderTags(
      ui.dialogDiscoveries,
      trip.discoveries
    );

    ui.dialogHighlights.replaceChildren();

    for (const highlight of trip.highlights || []) {

      ui.dialogHighlights.append(

        makeElement(
          "li",
          "",
          highlight
        )

      );
    }

    renderPracticalInfo(trip);

    ui.dialogSafety.textContent = trip.safety || "";
    ui.dialog.querySelector(".account-detail-actions")?.remove();
    const actions = makeElement("div", "account-detail-actions");
    actions.append(account.saveButton(trip), account.completeButton(trip));
    ui.dialogSafety.after(actions);

    if (!ui.dialog.open) {

      ui.dialog.showModal();
    }

    ui.dialog.scrollTop = 0;
  }

  /* Create adventure card */

  function makeCard(trip, index) {

    const card = makeElement(
      "article",
      "trip-card catalog-card"
    );

    const content = makeElement(
      "div",
      "trip-card-body"
    );

    /* Location */

    const location = makeElement(

      "p",

      "trip-location",

      trip.location

    );

    /* Primary activity */

    const category = makeElement(

      "span",

      "catalog-category",

      trip.category

    );

    const top = makeElement(
      "div",
      "catalog-card-top"
    );

    top.append(location, category);

    /* Adventure title and summary */

    const title = makeElement(
      "h3",
      "",
      trip.title
    );

    const summary = makeElement(

      "p",

      "trip-card-summary",

      trip.summary

    );

    /* Explore details button */

    const button = makeElement(

      "button",

      "primary-btn",

      "Explore details ↗"

    );

    button.type = "button";

    button.setAttribute(

      "aria-label",

      `Explore details for ${trip.title}`

    );

    button.addEventListener("click", () => {

      showDetails(trip, index);
    });

    const actions = makeElement(
      "div",
      "trip-actions"
    );

    actions.append(button, account.saveButton(trip), account.completeButton(trip));

    /* Assemble card */

    content.append(

      top,

      title,

      summary,

      makeMeta(trip),

      actions

    );

    card.append(

      makeVisual(trip, index),

      content

    );

    return card;
  }

  function renderRegionFilters() {
    const options = [null, ...REGIONS];
    ui.filters.replaceChildren(...options.map(region => {
      const active = region === selectedRegion;
      const link = makeElement("a", `filter-chip${active ? " active" : ""}`,
        region || "All regions");
      link.href = region
        ? `all-adventures.html?region=${encodeURIComponent(region)}`
        : "all-adventures.html";
      if (active) link.setAttribute("aria-current", "page");
      return link;
    }));
  }

  /* Display all adventures */

  function renderAdventures() {

    ui.grid.replaceChildren();

    ui.count.textContent = `(${visibleTrips.length})`;

    ui.error.hidden = visibleTrips.length > 0 || Boolean(selectedRegion && trips.length);

    if (selectedRegion) {

      ui.title.innerHTML = `${selectedRegion} <em>Adventures.</em>`;

      ui.message.textContent =
        `Explore ${visibleTrips.length} outdoor experiences in ${selectedRegion}.`;

    } else {

      ui.title.innerHTML = `All <em>Adventures.</em>`;

      ui.message.textContent =
        `Explore all ${visibleTrips.length} outdoor experiences across Greece.`;

    }

    if (!visibleTrips.length) {

      ui.message.textContent = selectedRegion
        ? `There are no adventures in ${selectedRegion} yet.`
        : "";

      return;
    }

    for (const trip of visibleTrips) {
      const index = trips.indexOf(trip);

      ui.grid.append(

        makeCard(trip, index)

      );
    }
  }

  /* Close adventure details */

  ui.dialogClose.addEventListener("click", () => {

    ui.dialog.close();

  });

  /* Close when clicking outside */

  ui.dialog.addEventListener("click", event => {

    if (event.target !== ui.dialog) {

      return;
    }

    const rect = ui.dialog.getBoundingClientRect();

    const outside =

      event.clientX < rect.left ||

      event.clientX > rect.right ||

      event.clientY < rect.top ||

      event.clientY > rect.bottom;

    if (outside) {

      ui.dialog.close();
    }

  });

  /* Initialize page */

  renderRegionFilters();
  renderAdventures();

})();