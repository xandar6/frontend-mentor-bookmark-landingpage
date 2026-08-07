// Keep this breakpoint synchronized with the mobile header breakpoint in CSS.
const mobileMenuQuery = window.matchMedia("(max-width: 43.75rem)");

// Store related image paths together so they are easy to find and update.
const menuIcons = {
  open: "images/icon-close.svg",
  closed: "images/icon-hamburger.svg",
};
const menuTransitionDuration = 200;

// This exported function is the module's public entry point. It finds the
// required elements and connects the menu's event listeners.
export function initMobileMenu() {
  // Find the elements this component needs from the document.
  const menuToggle = document.querySelector(".site-header__menu-toggle");
  const siteHeader = document.querySelector(".site-header");
  const primaryNav = document.querySelector(".site-header__nav");
  const menuToggleImage = menuToggle?.querySelector("img");
  const pageRegions = document.querySelectorAll("main, footer");

  // Stop safely when the expected header markup is not present. This makes the
  // module reusable on another page without causing a null-reference error.
  if (!menuToggle || !siteHeader || !primaryNav || !menuToggleImage) return;

  const navLinks = primaryNav.querySelectorAll(".site-header__nav-link");

  // Save the pending focus timer so it can be cancelled when state changes.
  let focusTimer;

  // These helpers give readable names to checks used in several places.
  function isMobileMenu() {
    return mobileMenuQuery.matches;
  }

  function isMenuOpen() {
    return siteHeader.classList.contains("is-open");
  }

  // Keep every part of the menu state synchronized in one function: CSS
  // classes, page scrolling, ARIA attributes, the icon and keyboard focus.
  function setMenuState(isOpen, options = {}) {
    window.clearTimeout(focusTimer);

    // These classes display the overlay and prevent the page behind it from
    // scrolling while the menu is open.
    siteHeader.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("has-open-menu", isOpen);
    document.documentElement.classList.toggle("has-open-menu", isOpen);

    // `inert` prevents keyboard, pointer and screen-reader interaction with
    // the page behind the open menu. `aria-hidden` provides the same intent
    // for assistive technologies that do not fully support `inert` yet.
    pageRegions.forEach((region) => {
      region.inert = isOpen;
      if (isOpen) {
        region.setAttribute("aria-hidden", "true");
      } else {
        region.removeAttribute("aria-hidden");
      }
    });

    // ARIA attributes announce the current state to assistive technology.
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menuToggleImage.src = isOpen ? menuIcons.open : menuIcons.closed;

    // Keyboard users are moved into the menu after its transition finishes.
    if (isOpen && options.moveFocus && isMobileMenu()) {
      focusTimer = window.setTimeout(() => {
        if (isMenuOpen() && isMobileMenu()) {
          primaryNav.querySelector(".site-header__nav-link")?.focus();
        }
      }, menuTransitionDuration);
    }

    // Escape closes the menu and returns focus to the button that opened it.
    if (!isOpen && options.restoreFocus) {
      menuToggle.focus();
    }
  }

  function closeMenu() {
    setMenuState(false);
  }

  function toggleMenu(event) {
    // Keyboard-generated clicks have `detail === 0`; pointer clicks have a
    // positive value. Only keyboard users need automatic focus movement.
    const wasKeyboardActivated = event.detail === 0;
    setMenuState(!isMenuOpen(), {
      moveFocus: wasKeyboardActivated,
    });

    // Remove pointer focus so it does not display a keyboard-style focus ring.
    if (!wasKeyboardActivated) {
      menuToggle.blur();
    }
  }

  // Keep Tab and Shift+Tab inside the visible overlay rather than allowing
  // focus to move into the page behind the menu.
  function trapFocus(event) {
    const focusableElements = siteHeader.querySelectorAll(
      "a[href], button:not([disabled])",
    );
    const visibleElements = [...focusableElements].filter((element) => {
      return element.offsetParent !== null;
    });
    const firstElement = visibleElements[0];
    const lastElement = visibleElements[visibleElements.length - 1];
    if (!firstElement || !lastElement) return;
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  function handleKeydown(event) {
    if (!isMenuOpen() || !isMobileMenu()) return;
    if (event.key === "Escape") {
      setMenuState(false, { restoreFocus: true });
    } else if (event.key === "Tab") {
      trapFocus(event);
    }
  }

  // Connect user actions to the helper functions above.
  menuToggle.addEventListener("click", toggleMenu);
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", handleKeydown);

  // Reset the mobile-only state if the viewport grows to desktop size.
  mobileMenuQuery.addEventListener("change", (event) => {
    if (!event.matches) closeMenu();
  });
}
