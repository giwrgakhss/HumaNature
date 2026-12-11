"use strict";

(() => {
  const USERS_KEY = "humanatureUsers";
  const SESSION_KEY = "humanatureCurrentUser";
  const GUEST_SAVED_KEY = "humanatureSavedTrips";
  const CHANGE_EVENT = "humanature:adventure-change";
  const COLORS = ["color-dibber", "color-pink", "color-blue", "color-green"];

  function readList(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) {
      console.warn("Unable to read", key, error);
      return [];
    }
  }

  function currentUser() {
    try {
      const username = sessionStorage.getItem(SESSION_KEY);
      if (!username) return null;
      const user = readList(USERS_KEY).find(item =>
        typeof item?.username === "string" &&
        item.username.toLowerCase() === username
      );
      if (!user) return null;
      const { firstName, lastName, email, username: name } = user;
      return { firstName, lastName, email, username: name };
    } catch (error) {
      return null;
    }
  }

  function userKey(prefix, user) {
    return `${prefix}:${encodeURIComponent(user.username.toLowerCase())}`;
  }

  function savedKey() {
    const user = currentUser();
    return user ? userKey(GUEST_SAVED_KEY, user) : GUEST_SAVED_KEY;
  }

  function getSaved() {
    return [...new Set(readList(savedKey()).filter(id => typeof id === "string"))];
  }

  function getGuestSaved() {
    return [...new Set(readList(GUEST_SAVED_KEY).filter(id => typeof id === "string"))];
  }

  function notifyChange() {
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  function toggleSaved(id) {
    const saved = new Set(getSaved());
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    localStorage.setItem(savedKey(), JSON.stringify([...saved]));
    notifyChange();
  }

  function importGuestSaved() {
    if (!currentUser()) return;
    const saved = [...new Set([...getSaved(), ...getGuestSaved()])];
    localStorage.setItem(savedKey(), JSON.stringify(saved));
    notifyChange();
  }

  function getCompleted() {
    const user = currentUser();
    if (!user) return [];
    const entries = readList(userKey("humanatureCompletedTrips", user));
    const seen = new Set();
    return entries.filter(entry => {
      if (typeof entry?.tripId !== "string" || seen.has(entry.tripId)) return false;
      seen.add(entry.tripId);
      return true;
    });
  }

  function getCompletion(id) {
    return getCompleted().find(entry => entry.tripId === id) || null;
  }

  function saveCompletion(tripId, rating, review) {
    const user = currentUser();
    if (!user) throw new Error("Please log in first.");
    const entries = getCompleted();
    const previous = entries.find(entry => entry.tripId === tripId);
    const entry = {
      tripId,
      rating: Number.isInteger(rating) && rating >= 1 && rating <= 5 ? rating : null,
      review: String(review || "").trim().slice(0, 1000),
      completedAt: previous?.completedAt || new Date().toISOString()
    };
    localStorage.setItem(userKey("humanatureCompletedTrips", user), JSON.stringify([
      ...entries.filter(item => item.tripId !== tripId), entry
    ]));
  }

  function getLevel(count = getCompleted().length) {
    if (count >= 20) return { level: 5, start: 20, target: null };
    if (count >= 10) return { level: 4, start: 10, target: 20 };
    if (count >= 5) return { level: 3, start: 5, target: 10 };
    if (count >= 3) return { level: 2, start: 3, target: 5 };
    return { level: 1, start: 0, target: 3 };
  }

  function element(tag, className = "", text = "") {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  function loginURL() {
    const page = location.pathname.split("/").pop() || "index.html";
    return `index.html?account=login&return=${encodeURIComponent(page)}`;
  }

  function profileLink() {
    const link = element("a", "profile-icon");
    link.href = "profile.html";
    link.setAttribute("aria-label", "Open my profile");
    link.title = "My profile";
    link.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/></svg>`;
    return link;
  }

  function makeVisual(trip, index = 0) {
    const visual = element("div", `trip-visual ${COLORS[index % COLORS.length]}`);
    const image = document.createElement("img");
    const base = `assets/images/trips/${trip.id}`;
    let triedJpeg = false;
    image.alt = trip.title;
    image.loading = "lazy";
    image.addEventListener("error", () => {
      if (!triedJpeg) {
        triedJpeg = true;
        image.src = `${base}.jpeg`;
      } else image.remove();
    });
    image.src = `${base}.jpg`;
    visual.append(image);
    return visual;
  }

  function updateButtons() {
    const saved = new Set(getSaved());
    const completed = new Set(getCompleted().map(entry => entry.tripId));
    const user = currentUser();
    document.querySelectorAll("[data-account-save]").forEach(button => {
      const active = saved.has(button.dataset.accountSave);
      button.textContent = active ? "♥ Saved" : "♡ Save";
      button.classList.toggle("is-saved", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-account-complete]").forEach(button => {
      const done = completed.has(button.dataset.accountComplete);
      button.textContent = done ? "✓ Completed · Edit review" : "Mark as completed ✓";
      button.classList.toggle("is-completed", done);
      button.title = !user ? "Log in to record your adventure" : "";
    });
  }

  function saveButton(trip) {
    const button = element("button", "secondary-btn save-btn");
    button.type = "button";
    button.dataset.accountSave = trip.id;
    const active = getSaved().includes(trip.id);
    button.textContent = active ? "♥ Saved" : "♡ Save";
    button.classList.toggle("is-saved", active);
    button.setAttribute("aria-pressed", String(active));
    button.addEventListener("click", () => {
      try { toggleSaved(trip.id); }
      catch (error) { alert("Unable to save this adventure. Check browser storage."); }
    });
    return button;
  }

  function completeButton(trip) {
    const button = element("button", "secondary-btn complete-btn");
    button.type = "button";
    button.dataset.accountComplete = trip.id;
    const done = Boolean(getCompletion(trip.id));
    button.textContent = done ? "✓ Completed · Edit review" : "Mark as completed ✓";
    button.classList.toggle("is-completed", done);
    button.addEventListener("click", () => {
      if (!currentUser()) {
        if (confirm("Log in or sign up to record completed adventures. Continue?")) {
          location.assign(loginURL());
        }
        return;
      }
      openReview(trip);
    });
    return button;
  }

  /* Shared review dialog */
  let dialog = null;
  let activeTrip = null;
  let activeUsername = null;
  let rating = 0;

  function createReviewDialog() {
    dialog = element("dialog", "review-dialog");
    dialog.setAttribute("aria-labelledby", "review-title");
    dialog.innerHTML = `
      <div class="review-header">
        <span>HUMANATURE / YOUR EXPERIENCE</span>
        <button type="button" class="review-close" aria-label="Close review">×</button>
      </div>
      <form class="review-form">
        <h2 id="review-title"></h2>
        <p id="review-trip"></p>
        <p>How was your experience? (optional)</p>
        <div class="review-stars" role="group" aria-label="Rating out of five">
          ${[1, 2, 3, 4, 5].map(n => `<button type="button" data-star="${n}" aria-label="${n} out of 5" aria-pressed="false">☆</button>`).join("")}
        </div>
        <div class="review-rating-info">
          <span id="review-rating-text" aria-live="polite">No rating selected</span>
          <button type="button" id="review-clear-rating">Clear rating</button>
        </div>
        <label for="review-text">Tell us about your adventure (optional)</label>
        <textarea id="review-text" maxlength="1000" rows="4" placeholder="What did you enjoy the most?"></textarea>
        <p id="review-error" role="alert"></p>
        <button class="primary-btn" type="submit" id="review-submit">Save & Complete ↗</button>
        <button type="button" class="review-skip">Complete without review</button>
      </form>`;
    document.body.append(dialog);
    dialog.querySelector(".review-close").addEventListener("click", () => dialog.close());
    dialog.querySelectorAll("[data-star]").forEach(button => {
      button.addEventListener("click", () => {
        rating = Number(button.dataset.star);
        renderRating();
      });
    });
    dialog.querySelector("#review-clear-rating").addEventListener("click", () => {
      rating = 0;
      renderRating();
    });
    dialog.querySelector("form").addEventListener("submit", event => {
      event.preventDefault();
      finishReview(false);
    });
    dialog.querySelector(".review-skip").addEventListener("click", () => finishReview(true));
  }

  function renderRating() {
    dialog.querySelectorAll("[data-star]").forEach(button => {
      const value = Number(button.dataset.star);
      button.textContent = value <= rating ? "★" : "☆";
      button.setAttribute("aria-pressed", String(value === rating));
    });
    dialog.querySelector("#review-rating-text").textContent = rating ? `${rating} / 5` : "No rating selected";
  }

  function openReview(trip) {
    if (!dialog) createReviewDialog();
    if (dialog.open) return;
    activeTrip = trip;
    activeUsername = currentUser()?.username;
    const existing = getCompletion(trip.id);
    rating = existing?.rating || 0;
    dialog.querySelector("#review-title").textContent = existing ? "Your adventure review." : "Adventure completed?";
    dialog.querySelector("#review-trip").textContent = trip.title;
    dialog.querySelector("#review-text").value = existing?.review || "";
    dialog.querySelector("#review-submit").textContent = existing ? "Save review ↗" : "Save & Complete ↗";
    dialog.querySelector(".review-skip").hidden = Boolean(existing);
    dialog.querySelector("#review-error").textContent = "";
    renderRating();
    dialog.showModal();
  }

  function finishReview(skip) {
    try {
      if (!activeTrip || !activeUsername || currentUser()?.username !== activeUsername) {
        throw new Error("Your account session changed.");
      }
      saveCompletion(activeTrip.id, skip ? null : rating, skip ? "" : dialog.querySelector("#review-text").value);
      dialog.close();
      activeTrip = null;
      activeUsername = null;
      notifyChange();
    } catch (error) {
      dialog.querySelector("#review-error").textContent = "Unable to save your adventure. Check your account and browser storage.";
    }
  }

  /* Profile shortcut on adventure pages */
  const header = document.querySelector(".site-header");
  if (header && currentUser() && !document.getElementById("user-actions") && !document.getElementById("profile-content")) {
    header.append(profileLink());
  }

  window.addEventListener(CHANGE_EVENT, updateButtons);
  window.addEventListener("storage", event => {
    if (event.key === null || event.key.startsWith("humanature")) notifyChange();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) location.reload();
  });

  window.HumaNatureAccount = {
    currentUser, savedKey, getSaved, getGuestSaved, toggleSaved, importGuestSaved,
    getCompleted, getCompletion, getLevel, makeVisual, saveButton, completeButton,
    loginURL, profileLink, CHANGE_EVENT
  };
})();
