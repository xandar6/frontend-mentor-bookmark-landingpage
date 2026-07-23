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
