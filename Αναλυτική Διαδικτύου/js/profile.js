"use strict";

(() => {
  const account = window.HumaNatureAccount;
  const trips = Array.isArray(window.HUMANATURE_TRIPS) ? window.HUMANATURE_TRIPS : [];
  const byId = new Map(trips.map((trip, index) => [trip.id, { trip, index }]));
  const $ = id => document.getElementById(id);

  function element(tag, className = "", text = "") {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  function renderLevel(count) {
    const { level, start, target } = account.getLevel(count);
    $("profile-level").textContent = `Level ${level}`;
    $("level-progress-title").textContent = target ? `Progress to Level ${level + 1}` : "Highest level reached!";
    $("level-progress-count").textContent = target ? `${count - start} / ${target - start} adventures` : `${count} completed adventures`;
    const progress = $("level-progress");
    progress.max = target ? target - start : 1;
    progress.value = target ? count - start : 1;
    $("level-progress-message").textContent = target
      ? `Complete ${target - count} more ${target - count === 1 ? "adventure" : "adventures"} to reach Level ${level + 1}.`
      : "Congratulations! You have reached the highest level.";
    $("level-milestones").replaceChildren(...[0, 3, 5, 10, 20].map((threshold, index) => {
      const milestone = element("div", `level-milestone${count >= threshold ? " is-unlocked" : ""}`);
      milestone.append(element("span", "milestone-circle", count >= threshold ? "✓" : String(index + 1)), element("strong", "", `Level ${index + 1}`), element("small", "", `${threshold} total`));
      return milestone;
    }));
  }

  function makeCard(id, completion = null) {
    const found = byId.get(id);
    const trip = found?.trip || { id, title: "Unavailable adventure", location: "Destination no longer in the catalogue" };
    const card = element("article", "trip-card profile-trip-card");
    const body = element("div", "trip-card-body");
    body.append(element("p", "trip-location", trip.location), element("h3", "", trip.title));
    if (completion) {
      body.append(element("span", "completed-label", "✓ Completed"));
      const date = new Date(completion.completedAt);
      if (!Number.isNaN(date.getTime())) {
        body.append(element("p", "profile-date", date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })));
      }
      const rating = Number(completion.rating);
      if (Number.isInteger(rating) && rating >= 1 && rating <= 5) {
        const stars = element("p", "profile-review-stars", "★".repeat(rating) + "☆".repeat(5 - rating));
        stars.setAttribute("aria-label", `${rating} out of 5 stars`);
        body.append(stars);
      } else body.append(element("p", "profile-date", "Not rated yet"));
      body.append(element("p", "profile-review-text", completion.review || "No review written yet."));
    } else if (found) {
      body.append(element("p", "trip-card-summary", trip.summary));
    }
    const actions = element("div", "trip-actions");
    if (!completion) actions.append(account.saveButton(trip));
    if (found || completion) actions.append(account.completeButton(trip));
    body.append(actions);
    card.append(account.makeVisual(trip, found?.index || 0), body);
    return card;
  }

  function renderProfile() {
    const user = account.currentUser();
    $("profile-guest").hidden = Boolean(user);
    $("profile-content").hidden = !user;
    if (!user) return;
    $("profile-name").textContent = `${user.firstName} ${user.lastName}.`;
    $("profile-handle").textContent = `@${user.username}`;
    $("profile-firstname").textContent = user.firstName;
    $("profile-lastname").textContent = user.lastName;
    $("profile-email").textContent = user.email;
    $("profile-username").textContent = user.username;

    const saved = account.getSaved();
    const completed = account.getCompleted().sort((a, b) => String(b.completedAt).localeCompare(String(a.completedAt)));
    renderLevel(completed.length);
    $("profile-saved-count").textContent = `(${saved.length})`;
    $("profile-completed-count").textContent = `(${completed.length})`;
    $("profile-saved-empty").hidden = saved.length > 0;
    $("profile-completed-empty").hidden = completed.length > 0;
    $("import-saved").hidden = !account.getGuestSaved().some(id => !saved.includes(id));
    $("profile-saved-grid").replaceChildren(...saved.map(id => makeCard(id)));
    $("profile-completed-grid").replaceChildren(...completed.map(entry => makeCard(entry.tripId, entry)));
  }

  $("import-saved").addEventListener("click", () => {
    if (!confirm("Copy saved adventures from this browser's guest list to your account?")) return;
    try { account.importGuestSaved(); }
    catch (error) { alert("Unable to import saved adventures."); }
  });

  $("profile-logout").addEventListener("click", () => {
    try {
      sessionStorage.removeItem("humanatureCurrentUser");
      sessionStorage.removeItem("humanaturePreferences");
      sessionStorage.removeItem("humanatureDraftPreferences");
      location.replace("index.html");
    } catch (error) { alert("Unable to log out. Please try again."); }
  });

  window.addEventListener(account.CHANGE_EVENT, renderProfile);
  renderProfile();
})();
