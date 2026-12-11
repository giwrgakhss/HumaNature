"use strict";

(() => {

  /* Find the existing header and logo */

  const header = document.querySelector(".site-header");
  const logo = header?.querySelector(".logo");

  if (!header || !logo) {
    return;
  }

  /* Avoid duplicate navigation */

  if (document.getElementById("site-menu")) {
    return;
  }

  /* Navigation links */

  const MENU_ITEMS = [

    {
      label: "Main",
      href: "index.html"
    },

    {
      label: "Take Questionnaire",
      href: "questionnaire.html"
    },

    {
      label: "All Adventures",
      href: "all-adventures.html"
    },

    {
      label: "About Us",
      href: "about.html"
    }

  ];

  /* Determine the current page */

  const currentPage =

    window.location.pathname.split("/").pop() ||

    "index.html";

  /* Create hamburger button */

  const toggleButton = document.createElement("button");

  toggleButton.id = "menu-toggle";
  toggleButton.className = "menu-toggle";
  toggleButton.type = "button";

  toggleButton.setAttribute(
    "aria-label",
    "Open navigation menu"
  );

  toggleButton.setAttribute("aria-expanded", "false");

  toggleButton.setAttribute("aria-controls", "site-menu");

  toggleButton.setAttribute("aria-haspopup", "dialog");

  /* Create the three lines */

  for (let i = 0; i < 3; i++) {

    const line = document.createElement("span");

    line.setAttribute("aria-hidden", "true");

    toggleButton.append(line);
  }

  /* Group hamburger and logo */

  const brand = document.createElement("div");

  brand.className = "menu-brand";

  header.insertBefore(brand, logo);

  brand.append(toggleButton, logo);

  /* Create sidebar */

  const sidebar = document.createElement("dialog");

  sidebar.id = "site-menu";

  sidebar.className = "site-menu-dialog";

  sidebar.setAttribute("aria-label", "Navigation menu");

  sidebar.innerHTML = `

    <div class="site-menu-content">

      <div class="site-menu-header">

        <a class="site-menu-logo" href="index.html">
          HumaNature<span>.</span>
        </a>

        <button id="menu-close"
                class="menu-close"
                type="button"
                aria-label="Close navigation menu"
                autofocus>
          ×
        </button>

      </div>

      <nav class="site-menu-navigation"
           aria-label="Main navigation">

        <p class="site-menu-eyebrow">
          EXPLORE
        </p>

        <ul class="site-menu-list"></ul>

      </nav>

      <footer class="site-menu-footer">

        <p class="menu-tagline">
          Connecting humans with nature.
        </p>

      </footer>

    </div>

  `;

  /* Create menu options */

  const menuList = sidebar.querySelector(".site-menu-list");

  for (const item of MENU_ITEMS) {

    const listItem = document.createElement("li");

    const link = document.createElement("a");

    link.href = item.href;

    link.className = "site-menu-link";

    const label = document.createElement("span");

    label.textContent = item.label;

    const arrow = document.createElement("span");

    arrow.className = "site-menu-arrow";

    arrow.textContent = "↗";

    arrow.setAttribute("aria-hidden", "true");

    link.append(label, arrow);

    /* Highlight the current page */

    if (currentPage === item.href) {

      link.classList.add("is-current");

      link.setAttribute("aria-current", "page");
    }

    /* Close sidebar when selecting an option */

    link.addEventListener("click", () => {

      closeMenu();

    });

    listItem.append(link);

    menuList.append(listItem);
  }

  /* Add sidebar to the page */

  document.body.append(sidebar);

  const closeButton = sidebar.querySelector("#menu-close");

  /* Open navigation menu */

  function openMenu() {

    if (sidebar.open) {
      return;
    }

    sidebar.showModal();

    toggleButton.setAttribute(
      "aria-expanded",
      "true"
    );

    toggleButton.setAttribute(
      "aria-label",
      "Close navigation menu"
    );

    closeButton.focus({
      preventScroll: true
    });
  }

  /* Close navigation menu */

  function closeMenu() {

    if (sidebar.open) {

      sidebar.close();
    }
  }

  /* Hamburger click */

  toggleButton.addEventListener("click", () => {

    if (sidebar.open) {

      closeMenu();

    } else {

      openMenu();
    }
  });

  /* X button */

  closeButton.addEventListener(
    "click",
    closeMenu
  );

  /* Close when clicking outside the sidebar */

  sidebar.addEventListener("click", event => {

    if (event.target !== sidebar) {
      return;
    }

    const rect = sidebar.getBoundingClientRect();

    const outside =

      event.clientX < rect.left ||

      event.clientX > rect.right ||

      event.clientY < rect.top ||

      event.clientY > rect.bottom;

    if (outside) {

      closeMenu();
    }
  });

  /* Restore hamburger state after closing */

  sidebar.addEventListener("close", () => {

    toggleButton.setAttribute(
      "aria-expanded",
      "false"
    );

    toggleButton.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

    toggleButton.focus({
      preventScroll: true
    });
  });

  /* Close when returning using browser history */

  window.addEventListener("pageshow", () => {

    closeMenu();

  });

})();