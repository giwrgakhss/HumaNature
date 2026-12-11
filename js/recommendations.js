"use strict";

(() => {

  /* Configuration */

  const PREFERENCES_KEY = "humanaturePreferences";
  const account = window.HumaNatureAccount;
  const QUESTIONNAIRE_VERSION = 6;

  const SAVED_CATEGORY = "Saved ♥";
  const ANYWHERE = "Anywhere in Greece";

  const MIN_MATCH = 60;

  const DEFAULT_PRIORITY_ORDER = [
    "region",
    "activities",
    "duration",
    "environments",
    "discoveries",
    "mood",
    "freeText"
  ];

  const PRIORITY_LABELS = {
    region: "Location",
    activities: "Activities",
    duration: "Duration",
    environments: "Natural environments",
    discoveries: "Discoveries",
    mood: "Mood",
    freeText: "Your description"
  };

  const EXPERIENCE_RANK = {
    Beginner: 0,
    Intermediate: 1,
    Advanced: 2
  };

  const TERRAIN = {
    "Flat terrain / no uphill": "flat",
    "Gentle slopes": "gentle",
    "Moderate uphill": "moderate",
    "Steep climbs": "steep"
  };

  const COLORS = [
    "color-dibber",
    "color-pink",
    "color-blue",
    "color-green"
  ];

  /* Discovery groups */

  const DISCOVERY_GROUPS = {

    "Birds & wildlife": [
      "Birds",
      "Wild animals",
      "Butterflies & insects"
    ],

    "Plants & fungi": [
      "Rare plants",
      "Wildflowers",
      "Ancient trees",
      "Mushrooms"
    ],

    "Waterfalls & springs": [
      "Waterfalls",
      "Natural springs"
    ],

    "Caves & rock formations": [
      "Caves",
      "Geological formations"
    ],

    "Scenic viewpoints": [
      "Hidden viewpoints"
    ],

    "Marine life": [
      "Marine Life",
      "Sea turtles",
      "Dolphins"
    ],

    "Starry skies": [
      "Starry skies"
    ]

  };

  /*
    Free text recognition

    Each rule contains:
    - Recognized words
    - Trip property
    - Value in trips.js
    - Label shown in Understood
  */

  const TEXT_RULES = [

    /* Environments */

    [
      /\b(?:mountain|mountains)\b|βουν|οροσειρ/,
      "environments", "Mountains", "Mountain"
    ],

    [
      /\b(?:forest|forests|woodland)\b|δασ/,
      "environments", "Forests", "Forest"
    ],

    [
      /\b(?:sea|beach|beaches|coast|coastal)\b|θαλασσ|παραλι/,
      "environments", "Beaches & sea", "Sea"
    ],

    [
      /\b(?:lake|lakes|river|rivers)\b|λιμν|ποταμ/,
      "environments", "Lakes & rivers", "Lakes & rivers"
    ],

    [
      /\b(?:canyon|canyons|gorge|gorges)\b|φαραγγ/,
      "environments", "Caves & canyons", "Canyons"
    ],

    /* Mood */

    [
      /\b(?:peace|peaceful|relax|relaxation|relaxing|calm|quiet)\b|ηρεμ|χαλαρω|ησυχ/,
      "moods", "Peace & relaxation", "Peace"
    ],

    [
      /\b(?:exciting|excitement|energy|adrenaline)\b|ενεργει|αδρεναλιν/,
      "moods", "Excitement & energy", "Excitement"
    ],

    [
      /\b(?:inspiration|inspired)\b|εμπνευσ/,
      "moods", "Inspiration", "Inspiration"
    ],

    [
      /\b(?:adventure|curiosity|adventurous)\b|περιπετει|περιεργει/,
      "moods", "Curiosity & adventure", "Adventure"
    ],

    [
      /\b(?:reconnect|reconnection)\b|επανασυνδε/,
      "moods", "Reconnection with nature", "Reconnection with nature"
    ],

    /* Activities */

    [
      /\b(?:hiking|hike|trekking)\b|πεζοπορ/,
      "activities", "Hiking", "Hiking"
    ],

    [
      /\b(?:climbing|climb)\b|αναρριχ/,
      "activities", "Climbing", "Climbing"
    ],

    [
      /\b(?:cycling|biking|bicycle)\b|ποδηλα/,
      "activities", "Cycling", "Cycling"
    ],

    [
      /\b(?:camping|camp)\b|καμπινγκ/,
      "activities", "Camping", "Camping"
    ],

    [
      /\b(?:photography|photograph|photos)\b|φωτογραφ/,
      "activities", "Nature photography", "Photography"
    ],

    [
      /\b(?:kayaking|kayak|snorkeling|snorkelling)\b|καγιακ/,
      "activities", "Sea adventures", "Sea adventure"
    ],

    [
      /\b(?:birdwatching|wildlife watching)\b|παρατηρηση πουλι/,
      "activities", "Wildlife watching", "Wildlife watching"
    ],

    /* Discoveries */

    [
      /\b(?:bird|birds|birdwatching)\b|πουλ/,
      "discoveries", "Birds", "Birds"
    ],

    [
      /\b(?:wildlife|wild animals)\b|αγρια ζω/,
      "discoveries", "Wild animals", "Wild animals"
    ],

    [
      /\b(?:mushroom|mushrooms|fungi)\b|μανιταρ/,
      "discoveries", "Mushrooms", "Mushrooms"
    ],

    [
      /\b(?:waterfall|waterfalls)\b|καταρρακ/,
      "discoveries", "Waterfalls", "Waterfalls"
    ],

    [
      /\b(?:wildflower|wildflowers)\b|αγριολουλουδ/,
      "discoveries", "Wildflowers", "Wildflowers"
    ],

    [
      /\b(?:rare plants)\b|σπανια φυτ/,
      "discoveries", "Rare plants", "Rare plants"
    ],

    [
      /\b(?:butterfly|butterflies|insects)\b|πεταλουδ|εντομ/,
      "discoveries", "Butterflies & insects", "Butterflies & insects"
    ],

    [
      /\b(?:ancient trees?|old trees?)\b|αιωνοβι/,
      "discoveries", "Ancient trees", "Ancient trees"
    ],

    [
      /\b(?:cave|caves)\b|σπηλαι/,
      "discoveries", "Caves", "Caves"
    ],

    [
      /\b(?:natural springs?|water springs?)\b|πηγ[εη]/,
      "discoveries", "Natural springs", "Natural springs"
    ],

    [
      /\b(?:turtle|turtles)\b|χελων/,
      "discoveries", "Sea turtles", "Sea turtles"
    ],

    [
      /\b(?:dolphin|dolphins)\b|δελφιν/,
      "discoveries", "Dolphins", "Dolphins"
    ],

    [
      /\b(?:marine life)\b|θαλασσια ζω/,
      "discoveries", "Marine Life", "Marine life"
    ],

    [
      /\b(?:stargazing|starry skies|stars)\b|αστερ/,
      "discoveries", "Starry skies", "Starry skies"
    ],

    [
      /\b(?:viewpoint|viewpoints|panoramic views)\b|θεα/,
      "discoveries", "Hidden viewpoints", "Scenic viewpoints"
    ],

    [
      /\b(?:geology|rock formations)\b|γεωλογ/,
      "discoveries", "Geological formations", "Rock formations"
    ],

    /* Regions */

    [
      /\b(?:athens|attica)\b|αθην|αττικ/,
      "region", "Attica", "Near Athens"
    ],

    [
      /\b(?:central greece)\b|στερεα ελλαδ/,
      "region", "Central Greece", "Central Greece"
    ],

    [
      /\b(?:peloponnese|peloponnesus)\b|πελοποννησ/,
      "region", "Peloponnese", "Peloponnese"
    ],

    [
      /\bthessaly\b|θεσσαλι/,
      "region", "Thessaly", "Thessaly"
    ],

    [
      /\b(?:epirus|ioannina)\b|ηπειρ|ιωαννιν|γιαννεν/,
      "region", "Epirus", "Epirus"
    ],

    [
      /\b(?:macedonia|thessaloniki)\b|μακεδον|θεσσαλονικ/,
      "region", "Macedonia", "Macedonia"
    ],

    [
      /\bthrace\b|θρακ/,
      "region", "Thrace", "Thrace"
    ],

    [
      /\b(?:ionian islands|corfu)\b|ιονι|κερκυρ/,
      "region", "Ionian Islands", "Ionian Islands"
    ],

    [
      /\b(?:aegean islands|cyclades|sporades)\b|αιγαι|κυκλαδ|σποραδ/,
      "region", "Aegean Islands", "Aegean Islands"
    ],

    [
      /\bcrete\b|κρητ/,
      "region", "Crete", "Crete"
    ],

    /* Duration */

    [
      /\b(?:full day|all day)\b|ολοημερ|ολοκληρη μερα/,
      "durationGroup", "Full day", "Full day"
    ],

    [
      /\b(?:under 2 hours|less than 2 hours)\b|κατω απο 2 ωρεσ/,
      "durationGroup", "Under 2 hours", "Under 2 hours"
    ],

    [
      /\b(?:multiple days|weekend)\b|σαββατοκυριακ|πολλεσ μερεσ/,
      "durationGroup", "Multiple days", "Multiple days"
    ]

  ];

  /* User interface */

  const ui = {

    app: document.getElementById("recommendations-app"),
    error: document.getElementById("page-error"),

    understoodSection: document.getElementById("understood-section"),
    understoodStatus: document.getElementById("understood-status"),
    understoodTags: document.getElementById("understood-tags"),

    priorityPanel: document.getElementById("priority-panel"),
    priorityList: document.getElementById("priority-list"),
    requiredSummary: document.getElementById("required-summary"),
    resetPriorities: document.getElementById("reset-priorities"),
    priorityAnnouncement: document.getElementById("priority-announcement"),

    regionControl: document.getElementById("region-alternatives-control"),
    allowOtherRegions: document.getElementById("allow-other-regions"),

    categories: document.getElementById("category-filters"),
    count: document.getElementById("results-count"),
    message: document.getElementById("results-message"),

    featured: document.getElementById("featured-trip"),
    grid: document.getElementById("trips-grid"),
    alternatives: document.getElementById("alternatives-heading"),

    empty: document.getElementById("empty-results"),
    emptyTitle: document.getElementById("empty-title"),
    emptyDescription: document.getElementById("empty-description"),
    clear: document.getElementById("clear-filters"),
    edit: document.getElementById("edit-preferences"),

    dialog: document.getElementById("trip-dialog"),
    dialogClose: document.getElementById("dialog-close"),
    dialogArt: document.getElementById("dialog-art"),
    dialogMatch: document.getElementById("dialog-match"),
    dialogSave: document.getElementById("dialog-save"),
    dialogTags: document.getElementById("dialog-matches"),
    dialogTitle: document.getElementById("dialog-title"),
    dialogLocation: document.getElementById("dialog-location"),
    dialogSummary: document.getElementById("dialog-summary"),
    dialogStats: document.getElementById("dialog-stats"),
    dialogHighlights: document.getElementById("dialog-highlights"),
    dialogSafety: document.getElementById("dialog-safety")

  };

  /* Storage */

  function readJSON(storage, key, fallback) {

    try {

      return JSON.parse(
        storage.getItem(key) || "null"
      ) ?? fallback;

    } catch (error) {

      console.warn(`Unable to read ${key}.`, error);

      return fallback;
    }
  }

  const preferences = readJSON(
    sessionStorage,
    PREFERENCES_KEY,
    null
  );

  const favorites = new Set(account.getSaved());

  const trips = Array.isArray(window.HUMANATURE_TRIPS)
    ? window.HUMANATURE_TRIPS
    : [];

  /* Helper functions */

  const unique = values => [...new Set(values)];

  const selections = key =>
    Array.isArray(preferences?.[key])
      ? preferences[key]
      : [];

  const first = key => selections(key)[0] || "";

  function makeElement(tag, className = "", text = "") {

    const node = document.createElement(tag);

    if (className) {
      node.className = className;
    }

    node.textContent = text;

    return node;
  }

  function makeButton(text, className, onClick) {

    const node = makeElement("button", className, text);

    node.type = "button";

    node.addEventListener("click", onClick);

    return node;
  }

  /* Free text processing */

  function normalize(text) {

    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/ς/g, "σ");
  }

  /*
    Avoid interpreting simple negative phrases
    as positive preferences.
  */

  function positiveMatch(text, pattern) {

    const negation =
      /(?:\b(?:no|not|without|avoid|don't want|don't like|do not want|do not like)\b|χωρισ|οχι|δεν θελω|δεν μου αρεσ)\s+(?:[\p{L}]+\s+){0,2}$/u;

    const matches = [
      ...text.matchAll(
        new RegExp(pattern.source, "gu")
      )
    ];

    return matches.some(match => {

      const before = text.slice(
        Math.max(0, match.index - 60),
        match.index
      );

      return !negation.test(before);
    });
  }

  const normalizedText = normalize(
    preferences?.freeText
  );

  const recognizedText = TEXT_RULES

    .filter(([pattern]) =>
      positiveMatch(normalizedText, pattern)
    )

    .map(([, field, value, label]) => ({
      field,
      value,
      label
    }));

  const textRegions = unique(

    recognizedText

      .filter(rule => rule.field === "region")

      .map(rule => rule.value)

  );

  const textSoftRules = recognizedText.filter(
    rule => rule.field !== "region"
  );

  const flatOnly =
    /\b(?:no uphill|without (?:any )?uphill|flat terrain|flat ground|flat only|no elevation gain)\b|χωρισ\s+ανηφορ|επιπεδο εδαφοσ/
      .test(normalizedText);

  const avoidSteep =
    /\b(?:no steep|without steep|avoid steep)\b|χωρισ\s+αποτομ|οχι\s+αποτομ/
      .test(normalizedText);

  /* Display understood words */

  function renderUnderstood() {

    const labels = recognizedText.map(
      rule => rule.label
    );

    if (flatOnly) {
      labels.push("Flat terrain only");
    }

    if (avoidSteep) {
      labels.push("Avoid steep climbs");
    }

    const understood = unique(labels);

    ui.understoodSection.hidden = false;

    ui.understoodTags.replaceChildren();

    if (!normalizedText.trim()) {

      ui.understoodStatus.textContent =
        "You haven't added a personal description.";

      return;
    }

    if (!understood.length) {

      ui.understoodStatus.textContent =
        "No specific preferences were recognized in your description.";

      return;
    }

    ui.understoodStatus.textContent = "";

    for (const label of understood) {

      ui.understoodTags.append(

        makeElement(
          "span",
          "understood-tag",
          `✓ ${label}`
        )

      );
    }
  }

  /* Region preferences */

  const chosenRegions = selections("region").includes(ANYWHERE)
    ? []
    : selections("region");

  const hasLocationPreference =
    chosenRegions.length > 0 ||
    textRegions.length > 0;

  let allowOtherRegions =
    hasLocationPreference &&
    preferences?.allowOtherRegions === true;

  function locationRatio(trip) {

    const checks = [];

    if (chosenRegions.length) {

      checks.push(
        chosenRegions.includes(trip.region)
      );
    }

    if (textRegions.length) {

      checks.push(
        textRegions.includes(trip.region)
      );
    }

    if (!checks.length) {
      return 1;
    }

    return checks.filter(Boolean).length / checks.length;
  }

  function locationDescription() {

    const parts = [];

    if (chosenRegions.length) {

      parts.push(
        chosenRegions.join(", ")
      );
    }

    if (textRegions.length) {

      const labels = recognizedText

        .filter(rule => rule.field === "region")

        .map(rule => rule.label);

      parts.push(
        unique(labels).join(", ")
      );
    }

    return unique(parts).join(" · ") || ANYWHERE;
  }

  /* Priority settings */

  const storedOrder = Array.isArray(preferences?.priorityOrder)
    ? preferences.priorityOrder
    : [];

  let priorityOrder = unique([

    ...storedOrder.filter(
      key => DEFAULT_PRIORITY_ORDER.includes(key)
    ),

    ...DEFAULT_PRIORITY_ORDER

  ]);

  let selectedPriority = null;

  let dragState = null;

  let rankedTrips = [];
  let regionalFallback = false;
  let fallbackRegions = [];

  let eligibleCount = 0;

  let selectedCategory = "All";

  let currentDetail = null;

  let colorByTripId = new Map();

  /*
    Location is only included in the weighted
    scoring when other regions are allowed.

    Free text is only included when relevant
    soft preferences have been recognized.
  */

  function activePriorities() {

    return priorityOrder.filter(key => {

      if (key === "region") {

        return hasLocationPreference &&
               allowOtherRegions;
      }

      if (key === "freeText") {

        return textSoftRules.length > 0;
      }

      return true;
    });
  }

  function savePrioritySettings() {

    try {

      preferences.priorityOrder = [...priorityOrder];

      preferences.allowOtherRegions = allowOtherRegions;

      sessionStorage.setItem(
        PREFERENCES_KEY,
        JSON.stringify(preferences)
      );

    } catch (error) {

      console.warn(
        "Unable to save priority settings.",
        error
      );
    }
  }

  function priorityValue(key) {

    if (key === "region") {
      return locationDescription();
    }

    if (key === "freeText") {
      return "Your description";
    }

    return selections(key).join(" · ");
  }

  /* Select a preference pill */

  function selectPriority(key) {

    selectedPriority = key;

    for (
      const chip of ui.priorityList.querySelectorAll(".priority-chip")
    ) {

      const active = chip.dataset.key === key;

      chip.classList.toggle(
        "is-selected",
        active
      );

      chip.setAttribute(
        "aria-pressed",
        String(active)
      );
    }
  }

  /* Render preference pills */

  function renderPriorityControls() {

    const active = activePriorities();

    ui.priorityPanel.hidden = false;

    ui.regionControl.hidden = !hasLocationPreference;

    ui.allowOtherRegions.checked = allowOtherRegions;

    const required = [

      `${first("experience")} level or easier`,

      selections("uphill").join(" / "),

      "At least one selected activity"

    ];

    if (hasLocationPreference && !allowOtherRegions) {

      required.unshift(
        locationDescription()
      );
    }

    if (flatOnly) {

      required.push("Flat terrain only");

    } else if (avoidSteep) {

      required.push("No steep climbs");
    }

    ui.requiredSummary.textContent =
      `Required: ${required.join(" · ")}`;

    if (!active.includes(selectedPriority)) {

      selectedPriority = null;
    }

    ui.priorityList.replaceChildren();

    active.forEach((key, index) => {

      const item = makeElement(
        "li",
        "priority-item"
      );

      item.dataset.key = key;

      const chip = makeElement(
        "button",
        "profile-pill priority-chip"
      );

      chip.type = "button";

      chip.dataset.key = key;

      const grip = makeElement(
        "span",
        "priority-grip",
        "⠿"
      );

      grip.setAttribute(
        "aria-hidden",
        "true"
      );

      const label = makeElement(
        "span",
        "priority-chip-label",
        priorityValue(key)
      );

      chip.append(grip, label);

      const selected = selectedPriority === key;

      chip.classList.toggle(
        "is-selected",
        selected
      );

      chip.setAttribute(
        "aria-pressed",
        String(selected)
      );

      chip.setAttribute(

        "aria-label",

        `${PRIORITY_LABELS[key]}: ${priorityValue(key)}. ` +
        `Priority ${index + 1} of ${active.length}. ` +
        "Drag or use arrow keys to reorder."

      );

      chip.title =
        `${PRIORITY_LABELS[key]} — drag to reorder`;

      chip.addEventListener("click", () => {

        selectPriority(key);
      });

      chip.addEventListener("pointerdown", startDrag);

      chip.addEventListener("pointermove", moveDrag);

      chip.addEventListener("pointerup", finishDrag);

      chip.addEventListener("pointercancel", cancelDrag);

      chip.addEventListener("lostpointercapture", cancelDrag);

      /* Keyboard alternative */

      chip.addEventListener("keydown", event => {

        const directions = {
          ArrowLeft: -1,
          ArrowUp: -1,
          ArrowRight: 1,
          ArrowDown: 1
        };

        if (Object.hasOwn(directions, event.key)) {

          event.preventDefault();

          const order = activePriorities();

          const currentIndex = order.indexOf(key);

          movePriorityTo(
            key,
            currentIndex + directions[event.key]
          );
        }
      });

      item.append(chip);

      ui.priorityList.append(item);

    });
  }

  /* Drag and drop */

  function startDrag(event) {

    if (
      !event.isPrimary ||
      event.button !== 0 ||
      dragState
    ) {

      return;
    }

    const chip = event.currentTarget;

    const key = chip.dataset.key;

    selectPriority(key);

    chip.focus({
      preventScroll: true
    });

    dragState = {

      key,

      chip,

      pointerId: event.pointerId,

      startX: event.clientX,

      startY: event.clientY,

      dragging: false,

      ghost: null

    };

    chip.setPointerCapture(
      event.pointerId
    );
  }

  function moveDrag(event) {

    if (
      !dragState ||
      event.pointerId !== dragState.pointerId
    ) {

      return;
    }

    const distance = Math.hypot(

      event.clientX - dragState.startX,

      event.clientY - dragState.startY

    );

    /* Ignore small movements from a simple click */

    if (!dragState.dragging && distance < 6) {

      return;
    }

    if (!dragState.dragging) {

      dragState.dragging = true;

      dragState.chip.classList.add("is-dragging");

      dragState.ghost = makeElement(

        "div",

        "priority-drag-ghost",

        priorityValue(dragState.key)

      );

      dragState.ghost.setAttribute(
        "aria-hidden",
        "true"
      );

      document.body.append(
        dragState.ghost
      );
    }

    event.preventDefault();

    dragState.ghost.style.left = `${event.clientX}px`;

    dragState.ghost.style.top = `${event.clientY}px`;

    clearDropIndicators();

    const target = getDropTarget(

      event.clientX,

      event.clientY

    );

    if (target) {

      target.item.classList.add(

        target.before
          ? "drop-before"
          : "drop-after"

      );
    }
  }

  function getDropTarget(x, y) {

    if (!dragState) {

      return null;
    }

    const listRect =
      ui.priorityList.getBoundingClientRect();

    /* Ignore drops outside the preference area */

    if (

      x < listRect.left - 8 ||

      x > listRect.right + 8 ||

      y < listRect.top - 12 ||

      y > listRect.bottom + 12

    ) {

      return null;
    }

    let closest = null;

    let closestDistance = Infinity;

    for (const item of ui.priorityList.children) {

      const rect = item.getBoundingClientRect();

      const dx = Math.max(
        rect.left - x,
        0,
        x - rect.right
      );

      const dy = Math.max(
        rect.top - y,
        0,
        y - rect.bottom
      );

      const distance = Math.hypot(dx, dy);

      if (distance < closestDistance) {

        closest = item;

        closestDistance = distance;
      }
    }

    if (
      !closest ||
      closest.dataset.key === dragState.key
    ) {

      return null;
    }

    const rect = closest.getBoundingClientRect();

    return {

      item: closest,

      key: closest.dataset.key,

      before: x < rect.left + rect.width / 2

    };
  }

  function clearDropIndicators() {

    for (const item of ui.priorityList.children) {

      item.classList.remove(

        "drop-before",

        "drop-after"

      );
    }
  }

  function cleanUpDrag() {

    if (!dragState) {

      return;
    }

    const state = dragState;

    dragState = null;

    state.chip.classList.remove("is-dragging");

    state.ghost?.remove();

    clearDropIndicators();

    if (state.chip.hasPointerCapture(state.pointerId)) {

      state.chip.releasePointerCapture(
        state.pointerId
      );
    }
  }

  function finishDrag(event) {

    if (
      !dragState ||
      event.pointerId !== dragState.pointerId
    ) {

      return;
    }

    const key = dragState.key;

    const target = dragState.dragging

      ? getDropTarget(
          event.clientX,
          event.clientY
        )

      : null;

    cleanUpDrag();

    if (!target) {

      return;
    }

    const order = activePriorities().filter(

      item => item !== key

    );

    let newIndex = order.indexOf(target.key);

    if (newIndex < 0) {

      return;
    }

    if (!target.before) {

      newIndex += 1;
    }

    order.splice(newIndex, 0, key);

    applyPriorityOrder(order, key);
  }

  function cancelDrag(event) {

    if (
      dragState &&
      event.pointerId === dragState.pointerId
    ) {

      cleanUpDrag();
    }
  }

  /* Move priorities using the keyboard */

  function movePriorityTo(key, newIndex) {

    const order = activePriorities();

    const oldIndex = order.indexOf(key);

    if (

      oldIndex < 0 ||

      newIndex < 0 ||

      newIndex >= order.length

    ) {

      return;
    }

    order.splice(oldIndex, 1);

    order.splice(newIndex, 0, key);

    applyPriorityOrder(order, key);
  }

  function applyPriorityOrder(newOrder, movedKey) {

    const active = new Set(
      activePriorities()
    );

    let index = 0;

    /*
      Update the visible priorities without losing
      the positions of inactive criteria.
    */

    priorityOrder = priorityOrder.map(key =>

      active.has(key)

        ? newOrder[index++]

        : key

    );

    selectedPriority = movedKey;

    savePrioritySettings();

    renderPriorityControls();

    refreshResults();

    const movedChip = ui.priorityList.querySelector(

      `button[data-key="${movedKey}"]`

    );

    movedChip?.focus({
      preventScroll: true
    });

    ui.priorityAnnouncement.textContent =

      `${PRIORITY_LABELS[movedKey]} is now priority ` +

      `${newOrder.indexOf(movedKey) + 1} of ${newOrder.length}.`;
  }

  /* Matching algorithm */

  function commonValues(preferred, offered) {

    if (!Array.isArray(offered)) {

      return [];
    }

    return preferred.filter(

      value => offered.includes(value)

    );
  }

  function matchRatio(preferred, offered) {

    if (

      !preferred.length ||

      !Array.isArray(offered) ||

      !offered.length

    ) {

      return 0;
    }

    return commonValues(preferred, offered).length /

      Math.min(preferred.length, offered.length);
  }

  /*
    Convert detailed discoveries from trips.js
    into the seven questionnaire groups.
  */

  function offeredDiscoveryGroups(trip) {

    return Object.entries(DISCOVERY_GROUPS)

      .filter(([, values]) =>

        values.some(value =>

          (trip.discoveries || []).includes(value)

        )

      )

      .map(([group]) => group);
  }

  function matchesTextRule(trip, rule) {

    const value = trip[rule.field];

    return Array.isArray(value)

      ? value.includes(rule.value)

      : value === rule.value;
  }

  /* Hard constraints */

  function isSuitable(trip) {

    /* Experience level */

    if (

      EXPERIENCE_RANK[trip.level] >

      EXPERIENCE_RANK[first("experience")]

    ) {

      return false;
    }

    /* Terrain */

    const allowedTerrain = selections("uphill").map(

      choice => TERRAIN[choice]

    );

    if (!allowedTerrain.includes(trip.uphill)) {

      return false;
    }

    /* At least one preferred activity */

    if (

      !commonValues(

        selections("activities"),

        trip.activities

      ).length

    ) {

      return false;
    }

    /* Strict region filtering */

    if (
      !allowOtherRegions &&
      locationRatio(trip) !== 1
    ) {

      return false;
    }

    /* Free text terrain restrictions */

    if (flatOnly && trip.uphill !== "flat") {

      return false;
    }

    if (avoidSteep && trip.uphill === "steep") {

      return false;
    }

    return true;
  }

  /* Calculate compatibility */

  function scoreTrip(trip) {

    const reasons = [];

    const ratios = {};

    const fields = {

      activities: trip.activities,

      environments: trip.environments,

      discoveries: offeredDiscoveryGroups(trip),

      mood: trip.moods

    };

    for (const [key, offered] of Object.entries(fields)) {

      const selected = selections(key);

      ratios[key] = matchRatio(
        selected,
        offered
      );

      reasons.push(
        ...commonValues(selected, offered)
      );
    }

    const regionMatch =
      locationRatio(trip) === 1;

    const durationMatch =
      first("duration") === trip.durationGroup;

    ratios.region = locationRatio(trip);

    ratios.duration = Number(durationMatch);

    if (hasLocationPreference && regionMatch) {

      reasons.push(trip.region);
    }

    if (durationMatch) {

      reasons.push(trip.durationGroup);
    }

    /* Free text compatibility */

    const textMatches = textSoftRules.filter(

      rule => matchesTextRule(trip, rule)

    );

    ratios.freeText = textSoftRules.length

      ? textMatches.length / textSoftRules.length

      : 0;

    reasons.push(

      ...textMatches.map(rule => rule.label)

    );

    /*
      Dynamic weights based on priority order.

      The first criterion has the largest weight,
      and the last criterion the smallest.
    */

    const keys = activePriorities();

    let totalWeight = 0;

    let weightedScore = 0;

    keys.forEach((key, index) => {

      const weight = keys.length - index;

      totalWeight += weight;

      weightedScore += weight * ratios[key];

    });

    const score = totalWeight

      ? 100 * weightedScore / totalWeight

      : 0;

    return {

      trip,

      score,

      percent: Math.round(score),

      reasons: unique(reasons),

      regionMatch,

      durationMatch

    };
  }

  /* Rank and filter trips */

  function rankTrips() {

    const eligible = trips.filter(isSuitable);

    eligibleCount = eligible.length;

    return eligible

      .map(scoreTrip)

      .filter(item => item.score >= MIN_MATCH)

      .sort((a, b) =>

        b.score - a.score ||

        Number(b.regionMatch) - Number(a.regionMatch) ||

        Number(b.durationMatch) - Number(a.durationMatch) ||

        a.trip.title.localeCompare(b.trip.title)

      );
  }

  /* Regional catalogue fallback: never counted as a recommendation. */
  function getRegionalAlternatives() {
    // Prefer the questionnaire regions; use an overlapping text region when possible.
    const overlap = chosenRegions.filter(region => textRegions.includes(region));
    fallbackRegions = overlap.length ? overlap
      : chosenRegions.length ? [...chosenRegions] : [...textRegions];
    return trips
      .filter(trip => !fallbackRegions.length || fallbackRegions.includes(trip.region))
      .map(trip => ({ ...scoreTrip(trip), isRegionalAlternative: true,
        suitable: isSuitable(trip) }))
      .sort((a, b) => Number(b.suitable) - Number(a.suitable) ||
        b.score - a.score || a.trip.title.localeCompare(b.trip.title));
  }

  function alternativeWarning(item) {
    const trip = item.trip;
    const differences = [];
    if (EXPERIENCE_RANK[trip.level] > EXPERIENCE_RANK[first("experience")]) {
      differences.push("requires a higher experience level");
    }
    if (!selections("uphill").map(choice => TERRAIN[choice]).includes(trip.uphill) ||
        (flatOnly && trip.uphill !== "flat") || (avoidSteep && trip.uphill === "steep")) {
      differences.push("terrain differs from your requirements");
    }
    if (!commonValues(selections("activities"), trip.activities).length) {
      differences.push("different activity");
    }
    if (!item.durationMatch) differences.push("different duration");
    if (!item.regionMatch && hasLocationPreference) differences.push("location differs from part of your preferences");
    return differences.length
      ? `Not a match: ${differences.join("; ")}. Check suitability before visiting.`
      : `Not a match: below the ${MIN_MATCH}% threshold. Check suitability before visiting.`;
  }

  function resultBadge(item) {
    return item.isRegionalAlternative
      ? makeElement("span", "match-badge", "Regional alternative")
      : makeMatchBadge(item.percent);
  }

  /* Trip visuals */

  function makeVisual(trip) {
    return account.makeVisual(trip, colorByTripId.get(trip.id) || 0);
  }

  function makeMatchBadge(percent) {

    const badge = makeElement(
      "span",
      "match-badge"
    );

    badge.setAttribute(
      "aria-label",
      `${percent}% match`
    );

    badge.append(

      makeElement("strong", "", `${percent}%`),

      document.createTextNode(" match")

    );

    return badge;
  }

  function makeMeta(trip) {

    const meta = makeElement(
      "div",
      "trip-meta"
    );

    const details = [

      trip.durationGroup,

      trip.level,

      `${trip.uphill} terrain`

    ];

    for (const detail of details) {

      meta.append(

        makeElement(
          "span",
          "meta-pill",
          detail
        )

      );
    }

    return meta;
  }

  function makeTags(item, limit = 3) {

    const tags = makeElement(
      "div",
      "matching-characteristics"
    );

    if (!item.reasons.length) {

      tags.append(

        makeElement(

          "span",

          "matching-empty",

          "Suitable for your experience and terrain"

        )

      );

      return tags;
    }

    for (const reason of item.reasons.slice(0, limit)) {

      tags.append(

        makeElement(

          "span",

          "matching-tag",

          `✓ ${reason}`

        )

      );
    }

    if (item.reasons.length > limit) {

      tags.append(

        makeElement(

          "span",

          "matching-tag",

          `+${item.reasons.length - limit} more`

        )

      );
    }

    return tags;
  }

  /* Saved adventures */

  function toggleFavorite(id) {
    try { account.toggleSaved(id); }
    catch (error) { alert("Unable to save this adventure. Check browser storage."); }
  }

  window.addEventListener(account.CHANGE_EVENT, () => {
    favorites.clear();
    account.getSaved().forEach(id => favorites.add(id));
    renderResults();
    updateDialogSave();
  });

  function updateDialogSave() {

    if (!currentDetail) {

      return;
    }

    const saved = favorites.has(
      currentDetail.trip.id
    );

    ui.dialogSave.textContent = saved

      ? "♥ Saved — remove"

      : "♡ Save adventure";

    ui.dialogSave.setAttribute(

      "aria-pressed",

      String(saved)

    );
  }

  /* Trip details dialog */

  /* Practical information is available only for enriched trips. */
  function renderPracticalInfo(trip) {
    const section = document.getElementById("dialog-practical");
    const list = document.getElementById("dialog-practical-list");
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

  function showDetails(item) {

    currentDetail = item;

    const { trip } = item;

    ui.dialogArt.replaceChildren(

      makeVisual(trip)

    );

    ui.dialogMatch.replaceChildren(

      resultBadge(item)

    );

    ui.dialogTitle.textContent = trip.title;

    ui.dialogLocation.textContent = trip.location;

    ui.dialogSummary.textContent = trip.summary;

    ui.dialogStats.replaceChildren(

      ...makeMeta(trip).children

    );

    const matchHeading = ui.dialogTags.previousElementSibling;
    matchHeading.textContent = item.isRegionalAlternative
      ? "Check before choosing" : "Why it matches";
    ui.dialogTags.replaceChildren(...(item.isRegionalAlternative
      ? [makeElement("p", "alternative-note", alternativeWarning(item))]
      : [...makeTags(item, Infinity).children]));

    ui.dialogHighlights.replaceChildren(

      ...(trip.highlights || []).map(value =>

        makeElement("li", "", value)

      )

    );

    renderPracticalInfo(trip);

    ui.dialogSafety.textContent = trip.safety;

    updateDialogSave();
    ui.dialog.querySelector(".account-detail-actions")?.remove();
    const completionActions = makeElement("div", "account-detail-actions");
    completionActions.append(account.completeButton(trip));
    ui.dialogSave.after(completionActions);

    ui.dialog.showModal();
  }

  /* Create trip cards */

  function makeCard(item, featured = false) {

    const { trip } = item;

    const card = makeElement(

      "article",

      featured ? "featured-card" : "trip-card"

    );

    const content = makeElement(

      "div",

      featured ? "featured-content" : "trip-card-body"

    );

    const top = makeElement(
      "div",
      "trip-card-top"
    );

    top.append(

      makeElement(
        "p",
        "trip-location",
        trip.location
      ),

      resultBadge(item)

    );

    if (featured) {

      content.append(

        makeElement(

          "p",

          "featured-kicker",

          "YOUR FEATURED ADVENTURE"

        )

      );
    }

    content.append(

      top,

      makeElement("h3", "", trip.title),

      makeElement(

        "p",

        featured
          ? "featured-summary"
          : "trip-card-summary",

        trip.summary

      ),

      makeMeta(trip),

      ...(item.isRegionalAlternative
        ? [makeElement("p", "alternative-note", alternativeWarning(item))]
        : [makeTags(item)])

    );

    const differences = [];

    if (!item.regionMatch) {

      differences.push(
        "Outside your preferred regions"
      );
    }

    if (!item.durationMatch) {

      differences.push(
        "Different from your preferred duration"
      );
    }

    if (!item.isRegionalAlternative && differences.length) {

      content.append(

        makeElement(

          "p",

          "alternative-note",

          differences.join(" · ")

        )

      );
    }

    const actions = makeElement(
      "div",
      "trip-actions"
    );

    actions.append(

      makeButton(

        "Explore details ↗",

        "primary-btn",

        () => showDetails(item)

      )

    );

    const saved = favorites.has(trip.id);

    const save = makeButton(

      saved ? "♥ Saved" : "♡ Save",

      `secondary-btn save-btn${saved ? " is-saved" : ""}`,

      () => toggleFavorite(trip.id)

    );

    save.setAttribute(
      "aria-pressed",
      String(saved)
    );

    save.setAttribute(

      "aria-label",

      `${saved ? "Remove" : "Save"} ${trip.title}` +

      `${saved ? " from saved adventures" : ""}`

    );

    actions.append(save, account.completeButton(trip));

    content.append(actions);

    if (featured) {

      card.append(
        content,
        makeVisual(trip)
      );

    } else {

      card.append(
        makeVisual(trip),
        content
      );

    }

    return card;
  }

  /* Category filters */

  function renderCategories() {

    const categories = [

      "All",

      ...new Set(

        rankedTrips.map(item => item.trip.category)

      ),

      SAVED_CATEGORY

    ];

    if (!categories.includes(selectedCategory)) {

      selectedCategory = "All";
    }

    ui.categories.replaceChildren(

      ...categories.map(category => {

        const active =
          selectedCategory === category;

        const chip = makeButton(

          category,

          `filter-chip${active ? " active" : ""}`,

          () => {

            selectedCategory = category;

            renderCategories();

            renderResults();

          }

        );

        chip.setAttribute(

          "aria-pressed",

          String(active)

        );

        return chip;

      })

    );
  }

  /* Empty results */

  function showEmptyState() {

    ui.empty.hidden = false;

    ui.clear.hidden =
      selectedCategory === "All";

    ui.edit.hidden =
      selectedCategory !== "All";

    if (selectedCategory === SAVED_CATEGORY) {

      if (favorites.size) {

        ui.emptyTitle.textContent =
          regionalFallback ? "No saved adventures in these alternatives."
            : "No saved adventures match your current profile.";

        ui.emptyDescription.textContent =
          "Try adjusting your preferences or priorities.";

      } else {

        ui.emptyTitle.textContent =
          "No saved adventures yet.";

        ui.emptyDescription.textContent =
          "Save an experience to find it here later.";

      }

    } else if (selectedCategory === "All") {

      const conflictingRegions =

        !allowOtherRegions &&

        chosenRegions.length > 0 &&

        textRegions.length > 0 &&

        !chosenRegions.some(

          region => textRegions.includes(region)

        );

      if (conflictingRegions) {

        ui.emptyTitle.textContent =
          "Your location preferences do not match.";

        ui.emptyDescription.textContent =

          "Your questionnaire and personal description " +

          "refer to different regions. Edit your answers " +

          "or allow recommendations from other regions.";

      } else if (eligibleCount > 0) {

        ui.emptyTitle.textContent =
          "No close matches found.";

        ui.emptyDescription.textContent =

          `No adventures reached the minimum ${MIN_MATCH}% match. ` +

          "Try changing your priorities or answers.";

      } else {

        ui.emptyTitle.textContent =
          "No suitable adventures found.";

        ui.emptyDescription.textContent =

          "Try adjusting your activities, location, " +

          "experience level or terrain preferences.";

      }

    } else {

      ui.emptyTitle.textContent =
        "No adventures in this category.";

      ui.emptyDescription.textContent =
        "Try another activity category.";

    }

    ui.message.textContent = "";
  }

  /* Display recommendations */

  function renderResults() {

    const results = rankedTrips.filter(item =>

      selectedCategory === "All" ||

      (

        selectedCategory === SAVED_CATEGORY

          ? favorites.has(item.trip.id)

          : item.trip.category === selectedCategory

      )

    );

    ui.count.textContent =
      `(${results.length})`;

    ui.featured.replaceChildren();

    ui.grid.replaceChildren();

    ui.empty.hidden =
      results.length > 0;

    ui.alternatives.hidden = regionalFallback ? !results.length : results.length < 2;
    ui.alternatives.textContent = regionalFallback
      ? (fallbackRegions.length
        ? `Other adventures in ${fallbackRegions.join(", ")} (${results.length})`
        : `Other adventures across Greece (${results.length})`)
      : "More Adventures For You";

    if (!results.length) {

      showEmptyState();

      return;
    }

    if (regionalFallback) {
      ui.grid.append(...results.map(item => makeCard(item)));
      ui.message.textContent = "No close matches found. " +
        "Explore these alternatives, which are not personalized recommendations. " +
        "They may differ from your activity, experience or terrain requirements. " +
        "Check suitability and safety before visiting.";
      if (chosenRegions.length && textRegions.length &&
          !chosenRegions.some(region => textRegions.includes(region))) {
        ui.message.textContent += " Your location answers differ, so these alternatives use the regions selected in the questionnaire.";
      }
      return;
    }

    ui.featured.append(

      makeCard(results[0], true)

    );

    ui.grid.append(

      ...results.slice(1).map(item =>

        makeCard(item)

      )

    );

    const alternatives = results.some(

      item => !item.regionMatch || !item.durationMatch

    );

    if (selectedCategory === SAVED_CATEGORY) {

      ui.message.textContent =
        "Your saved adventures, ranked by your current priorities.";

    } else {

      ui.message.textContent =

        `Showing adventures with at least ${MIN_MATCH}% match. ` +

        "Ranked by your personal priorities.";

      if (alternatives) {

        ui.message.textContent +=

          " Some adventures differ from your preferred " +

          "location or duration.";
      }
    }
  }

  /*
    Recalculate recommendations whenever
    priorities or location flexibility change.
  */

  function refreshResults() {

    rankedTrips = rankTrips();
    regionalFallback = false;
    fallbackRegions = [];
    if (!rankedTrips.length) {
      const alternatives = getRegionalAlternatives();
      if (alternatives.length) {
        rankedTrips = alternatives;
        regionalFallback = true;
      }
    }

    colorByTripId = new Map(

      rankedTrips.map((item, index) => [

        item.trip.id,

        index

      ])

    );

    renderCategories();

    renderResults();
  }

  /* Validate questionnaire */

  function validPreferences() {

    const required = [

      "activities",

      "duration",

      "mood",

      "experience",

      "region",

      "environments",

      "uphill",

      "discoveries"

    ];

    return (

      preferences?.questionnaireVersion ===
        QUESTIONNAIRE_VERSION &&

      required.every(

        key => selections(key).length > 0

      ) &&

      selections("duration").length === 1 &&

      selections("experience").length === 1 &&

      EXPERIENCE_RANK[first("experience")] !== undefined &&

      selections("discoveries").every(

        group => Object.hasOwn(DISCOVERY_GROUPS, group)

      ) &&

      selections("uphill").every(

        choice => Object.hasOwn(TERRAIN, choice)

      )

    );
  }

  /* Initialize page */

  function initialize() {

    if (!validPreferences()) {

      ui.error.hidden = false;

      return;
    }

    if (!trips.length) {

      ui.error.hidden = false;

      ui.error.querySelector("h2").textContent =
        "Could not load adventures.";

      ui.error.querySelector("p").textContent =

        "Check that data/trips.js exists and loads " +

        "before recommendations.js.";

      return;
    }

    renderPriorityControls();

    renderUnderstood();

    refreshResults();

    ui.app.hidden = false;
  }

  /* Event listeners */

  ui.clear.addEventListener("click", () => {

    selectedCategory = "All";

    renderCategories();

    renderResults();

  });

  ui.resetPriorities.addEventListener("click", () => {

    cleanUpDrag();

    priorityOrder = [...DEFAULT_PRIORITY_ORDER];

    selectedPriority = null;

    savePrioritySettings();

    renderPriorityControls();

    refreshResults();

    ui.priorityAnnouncement.textContent =
      "Priority order reset.";

  });

  ui.allowOtherRegions.addEventListener("change", () => {

    cleanUpDrag();

    allowOtherRegions =

      hasLocationPreference &&

      ui.allowOtherRegions.checked;

    savePrioritySettings();

    renderPriorityControls();

    refreshResults();

  });

  ui.dialogClose.addEventListener("click", () => {

    ui.dialog.close();

  });

  ui.dialogSave.addEventListener("click", () => {

    if (currentDetail) {

      toggleFavorite(currentDetail.trip.id);

    }

  });

  ui.dialog.addEventListener("click", event => {

    if (event.target === ui.dialog) {

      ui.dialog.close();

    }

  });

  initialize();

})();