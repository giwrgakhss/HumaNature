"use strict";

(() => {

  /* Storage keys */

  const USERS_KEY = "humanatureUsers";
  const CURRENT_USER_KEY = "humanatureCurrentUser";

  /* Password hashing settings */

  const HASH_ITERATIONS = 600000;

  /* User interface */

  const ui = {

    guestActions: document.getElementById("guest-actions"),
    userActions: document.getElementById("user-actions"),
    userGreeting: document.getElementById("user-greeting"),

    openLogin: document.getElementById("open-login"),
    openSignup: document.getElementById("open-signup"),


    dialog: document.getElementById("auth-dialog"),
    close: document.getElementById("auth-close"),

    title: document.getElementById("auth-title"),
    description: document.getElementById("auth-description"),

    loginTab: document.getElementById("login-tab"),
    signupTab: document.getElementById("signup-tab"),

    loginForm: document.getElementById("login-form"),
    signupForm: document.getElementById("signup-form"),

    switchToLogin: document.getElementById("switch-to-login"),
    switchToSignup: document.getElementById("switch-to-signup"),

    loginIdentifier: document.getElementById("login-identifier"),
    loginPassword: document.getElementById("login-password"),

    signupFirstName: document.getElementById("signup-firstname"),
    signupLastName: document.getElementById("signup-lastname"),
    signupEmail: document.getElementById("signup-email"),
    signupUsername: document.getElementById("signup-username"),
    signupPassword: document.getElementById("signup-password"),

    message: document.getElementById("auth-message")

  };

  let busy = false;

  /* Read registered users */

  function getUsers() {

    const stored = localStorage.getItem(USERS_KEY);

    if (!stored) {
      return [];
    }

    const users = JSON.parse(stored);

    if (!Array.isArray(users)) {
      throw new Error("Unable to read saved accounts.");
    }

    return users;
  }

  /* Save registered users */

  function saveUsers(users) {

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify(users)
    );
  }

  /* Get currently logged-in user */

  function getCurrentUser() {

    const currentUsername = sessionStorage.getItem(
      CURRENT_USER_KEY
    );

    if (!currentUsername) {
      return null;
    }

    return getUsers().find(user =>
      user.username.toLowerCase() === currentUsername
    ) || null;
  }

  /* Store current session */

  function setCurrentUser(user) {

    sessionStorage.setItem(
      CURRENT_USER_KEY,
      user.username.toLowerCase()
    );
  }

  /* Password hashing */

  function createSalt() {

    const salt = new Uint8Array(16);

    window.crypto.getRandomValues(salt);

    return Array.from(salt);
  }

  async function hashPassword(
    password,
    salt,
    iterations = HASH_ITERATIONS
  ) {

    if (!window.crypto?.subtle) {

      throw new Error(
        "Password processing is unavailable. " +
        "Please open the website using localhost."
      );
    }

    const encoder = new TextEncoder();

    const key = await window.crypto.subtle.importKey(

      "raw",

      encoder.encode(password),

      "PBKDF2",

      false,

      ["deriveBits"]

    );

    const hash = await window.crypto.subtle.deriveBits(

      {
        name: "PBKDF2",
        salt: new Uint8Array(salt),
        iterations: iterations,
        hash: "SHA-256"
      },

      key,

      256

    );

    return Array.from(new Uint8Array(hash))

      .map(byte =>
        byte.toString(16).padStart(2, "0")
      )

      .join("");
  }

  /* Display messages */

  function showMessage(message, type = "error") {

    ui.message.textContent = message;

    ui.message.className = `auth-message ${type}`;
  }

  function clearMessage() {

    ui.message.textContent = "";

    ui.message.className = "auth-message";
  }

  /* Disable controls during account processing */

  function setBusy(value) {

    busy = value;

    const buttons = ui.dialog.querySelectorAll("button");

    for (const button of buttons) {

      button.disabled = value;
    }

    ui.dialog.setAttribute(
      "aria-busy",
      String(value)
    );
  }

  /* Update the homepage header */

  function renderHeader() {

    let user = null;

    try {

      user = getCurrentUser();

    } catch (error) {

      console.warn("Unable to read account session.");
    }

    if (user) {

      ui.guestActions.hidden = true;

      ui.userActions.hidden = false;

      ui.userGreeting.textContent =
        `Welcome, ${user.firstName}!`;

    } else {

      ui.guestActions.hidden = false;

      ui.userActions.hidden = true;

      ui.userGreeting.textContent = "";
    }
  }

  /* Switch between Log In and Sign Up */

  function setMode(mode) {

    const isLogin = mode === "login";

    ui.loginForm.hidden = !isLogin;

    ui.signupForm.hidden = isLogin;

    ui.loginTab.classList.toggle(
      "is-active",
      isLogin
    );

    ui.signupTab.classList.toggle(
      "is-active",
      !isLogin
    );

    ui.loginTab.setAttribute(
      "aria-pressed",
      String(isLogin)
    );

    ui.signupTab.setAttribute(
      "aria-pressed",
      String(!isLogin)
    );

    if (isLogin) {

      ui.title.textContent = "Welcome back.";

      ui.description.textContent =
        "Ready for your next adventure?";

    } else {

      ui.title.textContent = "Join HumaNature.";

      ui.description.textContent =
        "Your next adventure begins here.";
    }

    clearMessage();
  }

  /* Open authentication dialog */

  function openAuth(mode) {

    setMode(mode);

    if (!ui.dialog.open) {

      ui.dialog.showModal();
    }

    if (mode === "login") {

      ui.loginIdentifier.focus();

    } else {

      ui.signupFirstName.focus();
    }
  }

  /* Reset password visibility */

  function resetPasswordVisibility() {

    const buttons = document.querySelectorAll(
      ".password-toggle"
    );

    for (const button of buttons) {

      const input = document.getElementById(
        button.dataset.target
      );

      input.type = "password";

      button.textContent = "Show";

      button.setAttribute(
        "aria-label",
        "Show password"
      );

      button.setAttribute(
        "aria-pressed",
        "false"
      );
    }
  }

  /* Close authentication dialog */

  function closeAuth() {

    if (busy) {
      return;
    }

    ui.dialog.close();
  }

  /* Check whether username or email already exists */

  function duplicateAccount(users, username, email) {

    if (
      users.some(user =>
        user.username.toLowerCase() === username.toLowerCase()
      )
    ) {

      return "This username is already taken.";
    }

    if (
      users.some(user =>
        user.email.toLowerCase() === email.toLowerCase()
      )
    ) {

      return "An account with this email already exists.";
    }

    return "";
  }

  /* Sign Up */

  ui.signupForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (busy) {
      return;
    }

    clearMessage();

    /* Read form values */

    const firstName = ui.signupFirstName.value.trim();

    const lastName = ui.signupLastName.value.trim();

    const email = ui.signupEmail.value.trim().toLowerCase();

    const username = ui.signupUsername.value.trim();

    const password = ui.signupPassword.value;

    /* Validate names */

    if (!firstName || !lastName) {

      showMessage(
        "Please enter your first and last name."
      );

      return;
    }

    /* Validate username */

    const usernamePattern = /^[a-zA-Z0-9_]{3,24}$/;

    if (!usernamePattern.test(username)) {

      showMessage(
        "Your username must contain 3–24 letters, " +
        "numbers or underscores."
      );

      return;
    }

    /* Validate password */

    if (password.length < 8) {

      showMessage(
        "Your password must be at least 8 characters long."
      );

      return;
    }

    let accountCreated = false;

    try {

      /* Check existing users */

      let users = getUsers();

      let duplicate = duplicateAccount(
        users,
        username,
        email
      );

      if (duplicate) {

        showMessage(duplicate);

        return;
      }

      setBusy(true);

      showMessage(
        "Creating your account...",
        "info"
      );

      /* Create password hash */

      const salt = createSalt();

      const passwordHash = await hashPassword(
        password,
        salt
      );

      /*
        Read users again in case another browser tab
        registered an account during password hashing.
      */

      users = getUsers();

      duplicate = duplicateAccount(
        users,
        username,
        email
      );

      if (duplicate) {

        showMessage(duplicate);

        return;
      }

      /* Create new user */

      const newUser = {

        firstName: firstName,

        lastName: lastName,

        email: email,

        username: username,

        passwordHash: passwordHash,

        salt: salt,

        hashIterations: HASH_ITERATIONS,

        createdAt: new Date().toISOString()

      };

      users.push(newUser);

      saveUsers(users);

      accountCreated = true;

      /* Automatically log in after registration */

      setCurrentUser(newUser);

      renderHeader();

      setBusy(false);

      ui.dialog.close();
      returnAfterLogin();

    } catch (error) {

      if (accountCreated) {

        showMessage(
          "Your account was created, but the login session " +
          "could not be started. Please try logging in."
        );

      } else {

        showMessage(
          "Unable to create your account. " +
          "Make sure browser storage is enabled and " +
          "try opening the website using localhost."
        );
      }

    } finally {

      setBusy(false);
    }
  });

  /* Log In */

  ui.loginForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (busy) {
      return;
    }

    clearMessage();

    const identifier = ui.loginIdentifier.value

      .trim()

      .toLowerCase();

    const password = ui.loginPassword.value;

    if (!identifier || !password) {

      showMessage(
        "Please enter your username or email and password."
      );

      return;
    }

    try {

      const users = getUsers();

      /* Find user by email or username */

      const user = users.find(user =>

        user.username.toLowerCase() === identifier ||

        user.email.toLowerCase() === identifier

      );

      if (!user) {

        showMessage(
          "Incorrect username, email or password."
        );

        return;
      }

      setBusy(true);

      showMessage(
        "Logging in...",
        "info"
      );

      /* Verify password */

      const passwordHash = await hashPassword(

        password,

        user.salt,

        user.hashIterations || HASH_ITERATIONS

      );

      if (passwordHash !== user.passwordHash) {

        showMessage(
          "Incorrect username, email or password."
        );

        return;
      }

      /* Create session */

      setCurrentUser(user);

      renderHeader();

      setBusy(false);

      ui.dialog.close();
      returnAfterLogin();

    } catch (error) {

      showMessage(
        "Unable to log in. " +
        "Check browser storage and try using localhost."
      );

    } finally {

      setBusy(false);
    }
  });

  /* Open Log In */

  ui.openLogin.addEventListener("click", () => {

    openAuth("login");
  });

  /* Open Sign Up */

  ui.openSignup.addEventListener("click", () => {

    openAuth("signup");
  });

  /* Form tabs */

  ui.loginTab.addEventListener("click", () => {

    setMode("login");

    ui.loginIdentifier.focus();
  });

  ui.signupTab.addEventListener("click", () => {

    setMode("signup");

    ui.signupFirstName.focus();
  });

  /* Bottom form links */

  ui.switchToLogin.addEventListener("click", () => {

    setMode("login");

    ui.loginIdentifier.focus();
  });

  ui.switchToSignup.addEventListener("click", () => {

    setMode("signup");

    ui.signupFirstName.focus();
  });

  /* Close button */

  ui.close.addEventListener("click", closeAuth);

  /* Close when clicking outside the dialog */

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

      closeAuth();
    }
  });

  /* Prevent closing with Escape while processing */

  ui.dialog.addEventListener("cancel", event => {

    if (busy) {

      event.preventDefault();
    }
  });

  /* Reset forms when dialog closes */

  ui.dialog.addEventListener("close", () => {

    ui.loginForm.reset();

    ui.signupForm.reset();

    resetPasswordVisibility();

    clearMessage();
  });

  /* Show / Hide passwords */

  document.querySelectorAll(".password-toggle")

    .forEach(button => {

      button.addEventListener("click", () => {

        const input = document.getElementById(
          button.dataset.target
        );

        const showPassword =
          input.type === "password";

        input.type = showPassword
          ? "text"
          : "password";

        button.textContent = showPassword
          ? "Hide"
          : "Show";

        button.setAttribute(

          "aria-label",

          showPassword
            ? "Hide password"
            : "Show password"

        );

        button.setAttribute(
          "aria-pressed",
          String(showPassword)
        );
      });

    });

  /* Update header if stored accounts change */

  window.addEventListener("storage", event => {

    if (event.key === USERS_KEY || event.key === null) {

      renderHeader();
    }
  });

  /* Return to the requested internal page after login */
  const query = new URLSearchParams(location.search);
  const allowedReturnPages = ["profile.html", "recommendations.html", "all-adventures.html"];
  function returnAfterLogin() {
    const page = query.get("return");
    if (allowedReturnPages.includes(page)) location.replace(page);
  }

  /* Initialize */
  renderHeader();
  if (query.get("account") === "login") {
    if (getCurrentUser()) returnAfterLogin();
    else openAuth("login");
  }

})();