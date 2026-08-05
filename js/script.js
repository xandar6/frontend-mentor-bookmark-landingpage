console.log(
  `Viewport Width: ${window.innerWidth}px, Height: ${window.innerHeight}px`,
);

/* -------------------------------------------------------------------------- */
/* HEADER                                                                     */
/* -------------------------------------------------------------------------- */
const btnMenuToggle = document.querySelector(".site-header__menu-toggle");
const primaryHeader = document.querySelector(".site-header");
const primaryNav = document.querySelector(".site-header__nav");
const btnMenuToggleImg = btnMenuToggle?.querySelector("img");
const navList = document.querySelectorAll(".site-header__nav-link");
const mobileMenuQuery = window.matchMedia("(max-width: 43.75rem)");
const menuIcons = {
  open: "images/icon-close.svg",
  closed: "images/icon-hamburger.svg",
};
const menuTransitionDuration = 200;
let menuFocusTimer;

initMenu();

function initMenu() {
  if (!btnMenuToggle || !primaryHeader || !primaryNav || !btnMenuToggleImg)
    return;

  btnMenuToggle.addEventListener("click", toggleMobileMenu);

  navList.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", handleMenuKeydown);

  // Reset the mobile-only state if the viewport changes to desktop.
  mobileMenuQuery.addEventListener("change", (event) => {
    if (!event.matches) {
      closeMobileMenu();
    }
  });
}

function toggleMobileMenu() {
  setMobileMenuState(!isMobileMenuOpen(), { moveFocus: true });
}

function closeMobileMenu() {
  setMobileMenuState(false);
}

function setMobileMenuState(isOpen, options = {}) {
  window.clearTimeout(menuFocusTimer);

  primaryHeader.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("has-open-menu", isOpen);
  document.documentElement.classList.toggle("has-open-menu", isOpen);

  btnMenuToggle.setAttribute("aria-expanded", String(isOpen));
  btnMenuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  btnMenuToggleImg.src = isOpen ? menuIcons.open : menuIcons.closed;

  if (isOpen && options.moveFocus && isMobileMenu()) {
    menuFocusTimer = window.setTimeout(() => {
      if (isMobileMenuOpen() && isMobileMenu()) {
        primaryNav.querySelector(".site-header__nav-link")?.focus();
      }
    }, menuTransitionDuration);
  }

  if (!isOpen && options.restoreFocus) {
    btnMenuToggle.focus();
  }
}

function handleMenuKeydown(event) {
  if (!isMobileMenuOpen() || !isMobileMenu()) return;

  if (event.key === "Escape") {
    setMobileMenuState(false, { restoreFocus: true });
    return;
  }

  if (event.key !== "Tab") return;

  trapMenuFocus(event);
}

function trapMenuFocus(event) {
  const focusableElements = primaryHeader.querySelectorAll(
    "a[href], button:not([disabled])",
  );
  const visibleFocusableElements = [...focusableElements].filter((element) => {
    return element.offsetParent !== null;
  });

  const firstElement = visibleFocusableElements[0];
  const lastElement =
    visibleFocusableElements[visibleFocusableElements.length - 1];

  if (!firstElement || !lastElement) return;

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  }

  if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
}

function isMobileMenuOpen() {
  return primaryHeader.classList.contains("is-open");
}

function isMobileMenu() {
  return mobileMenuQuery.matches;
}

/* -------------------------------------------------------------------------- */
/* TABS                                                                       */
/* -------------------------------------------------------------------------- */

const tabsContainer = document.querySelector(".tabs");
const tabsList = tabsContainer.querySelector(".tabs__list");
const tabsButtons = tabsList.querySelectorAll(".tabs__tab");
const tabsPanels = tabsContainer.querySelectorAll(".tabs__panel");

initTabs();

function initTabs() {
  const firstTab = tabsButtons[0];
  if (firstTab) activateTab(firstTab);
  tabsList.addEventListener("click", (e) => handleTabsClick(e));
  tabsList.addEventListener("keydown", (e) => handleTabsKeyDown(e));
}

function handleTabsClick(event) {
  const clickedTab = event.target.closest(".tabs__tab");
  activateTab(clickedTab);
}

function handleTabsKeyDown(event) {
  const allowedKeys = ["ArrowRight", "ArrowLeft", "Home", "End"];
  const pressedKey = event.key;
  if (!allowedKeys.includes(pressedKey)) return;
  event.preventDefault();

  const currentTabIndex = [...tabsButtons].indexOf(event.target);
  const nextTab = getNextTab(pressedKey, currentTabIndex);
  activateTab(nextTab);
  nextTab.focus();
}

function activateTab(clickedTab) {
  if (!clickedTab || clickedTab.getAttribute("aria-selected") === "true")
    return;
  const targetPanel = getPanelForTab(clickedTab);
  if (!targetPanel) return;

  tabsPanels.forEach((panel) => {
    panel.classList.add("hidden");
  });

  targetPanel.classList.remove("hidden");

  tabsButtons.forEach((tab) => {
    tab.setAttribute("aria-selected", "false");
    tab.setAttribute("tabindex", "-1");
  });

  clickedTab.setAttribute("aria-selected", "true");
  clickedTab.setAttribute("tabindex", "0");
}

function getPanelForTab(clickedTab) {
  const activePanelId = "#" + clickedTab.getAttribute("aria-controls");
  const activePanel = tabsContainer.querySelector(activePanelId);
  return activePanel;
}

function getNextTab(pressedKey, currTabIndex) {
  let nextTabIndex;
  switch (pressedKey) {
    case "ArrowRight":
      nextTabIndex = (currTabIndex + 1) % tabsButtons.length;
      break;
    case "ArrowLeft":
      nextTabIndex =
        (currTabIndex - 1 + tabsButtons.length) % tabsButtons.length;
      break;
    case "Home":
      nextTabIndex = 0;
      break;
    case "End":
      nextTabIndex = tabsButtons.length - 1;
      break;
    default:
      break;
  }
  return tabsButtons[nextTabIndex];
}

/* -------------------------------------------------------------------------- */
/* ACCORDION                                                                  */
/* -------------------------------------------------------------------------- */

// Store every accordion item so the same behaviour can be added to each one.
const accordionList = document.querySelectorAll(".accordion");

initAccordion();

function initAccordion() {
  // Each question button controls the accordion item that contains it.
  accordionList.forEach((accordion) => {
    const accordionButton = accordion.querySelector(".accordion-button");
    accordionButton.addEventListener("click", () => handleAccordion(accordion));
  });
}

function handleAccordion(accordion) {
  // This is a single-open accordion, so close any other open question first.
  resetAccordion(accordion);

  // Clicking the current question toggles it between open and closed.
  if (accordion.classList.contains("is-open")) {
    closeAccordion(accordion);
  } else {
    openAccordion(accordion);
  }
}

function resetAccordion(currentAccordion) {
  // closeAccordion ignores items that are already closed, so it is safe to
  // check every item except the one the user just clicked.
  accordionList.forEach((accordion) => {
    if (accordion !== currentAccordion) {
      closeAccordion(accordion);
    }
  });
}

function closeAccordion(accordion) {
  // Avoid adding transition listeners to an item that is already closed.
  if (!accordion.classList.contains("is-open")) return;

  const accordionPanel = accordion.querySelector(".accordion-panel");
  const accordionButton = accordion.querySelector(".accordion-button");

  // Wait for the CSS closing animation to finish before adding `hidden`.
  // Adding `hidden` now would set display: none and skip the animation.
  accordionPanel.addEventListener("transitionend", handlePanelTransition);

  // Keep the visual state and the state announced by screen readers in sync.
  accordionButton.setAttribute("aria-expanded", "false");
  accordion.classList.remove("is-open");
}

function openAccordion(accordion) {
  const accordionPanel = accordion.querySelector(".accordion-panel");
  const accordionButton = accordion.querySelector(".accordion-button");

  accordionButton.setAttribute("aria-expanded", "true");

  // Make the answer available before starting its opening animation.
  accordionPanel.hidden = false;

  // Two animation frames give the browser time to render the panel in its
  // collapsed 0fr state. Adding is-open afterward animates it toward 1fr.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      accordion.classList.add("is-open");
    });
  });
}

function handlePanelTransition(event) {
  const accordionPanel = event.currentTarget;

  // The answer content also has a padding transition, and its event bubbles
  // upward. Only handle the panel's grid-row transition.
  if (
    event.target !== accordionPanel ||
    event.propertyName !== "grid-template-rows"
  ) {
    return;
  }

  // The listener is only needed for this closing animation.
  accordionPanel.removeEventListener("transitionend", handlePanelTransition);

  const accordion = accordionPanel.closest(".accordion");

  // A user may reopen the question before the closing animation finishes.
  // Only hide the panel if it is still closed when the transition ends.
  if (accordion && !accordion.classList.contains("is-open")) {
    accordionPanel.hidden = true;
  }
}

/* -------------------------------------------------------------------------- */
/* CONTACT FORM                                                               */
/* -------------------------------------------------------------------------- */
const contactForm = document.querySelector(".contact__form");
const contactField = contactForm.querySelector(".contact__field");
const emailInput = contactForm.querySelector(".contact__email");

contactForm.addEventListener("submit", (e) => submitContactForm(e));

emailInput.addEventListener("input", (event) => {
  if (!contactField.classList.contains("is-invalid")) return;
  const emailText = emailInput.value.trim();
  const validEmail = validateEmail(emailText);
  toggleErrorState(validEmail);
});

function submitContactForm(e) {
  e.preventDefault();
  const emailText = emailInput.value.trim();
  const validEmail = validateEmail(emailText);

  toggleErrorState(validEmail);
  if (!validEmail) emailInput.focus();
}

function validateEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(email);
}

function toggleErrorState(validEmail) {
  if (!validEmail) {
    contactField.classList.add("is-invalid");
    emailInput.setAttribute("aria-invalid", "true");
  } else {
    contactField.classList.remove("is-invalid");
    emailInput.setAttribute("aria-invalid", "false");
  }
}
