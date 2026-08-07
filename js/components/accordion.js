// Find every FAQ item and connect its open/close behaviour.
export function initAccordion() {
  const accordionItems = document.querySelectorAll(".accordion");

  // An empty NodeList has a length of zero, so no setup is needed.
  if (!accordionItems.length) return;

  // Wait until the closing animation finishes before applying `hidden`.
  // Applying it immediately would remove the panel before it could animate.
  function handlePanelTransition(event) {
    const panel = event.currentTarget;

    // A padding transition also bubbles from the content. Only respond to the
    // panel's own grid-row transition.
    if (event.target !== panel || event.propertyName !== "grid-template-rows") {
      return;
    }
    panel.removeEventListener("transitionend", handlePanelTransition);
    const item = panel.closest(".accordion");
    if (item && !item.classList.contains("is-open")) {
      panel.hidden = true;
    }
  }

  function closeItem(item) {
    // Avoid unnecessary work when the item is already closed.
    if (!item.classList.contains("is-open")) return;
    const panel = item.querySelector(".accordion__panel");
    const button = item.querySelector(".accordion__button");
    if (!panel || !button) return;

    // Update the accessibility state and remove the class used by the CSS.
    panel.addEventListener("transitionend", handlePanelTransition);
    button.setAttribute("aria-expanded", "false");
    item.classList.remove("is-open");
  }

  function openItem(item) {
    const panel = item.querySelector(".accordion__panel");
    const button = item.querySelector(".accordion__button");
    if (!panel || !button) return;

    // Remove `hidden` first so the browser can render the collapsed panel.
    button.setAttribute("aria-expanded", "true");
    panel.hidden = false;

    // Two animation frames let the collapsed state render before `.is-open`
    // starts the CSS transition to the expanded state.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => item.classList.add("is-open"));
    });
  }

  function toggleItem(selectedItem) {
    // Record the requested action before closing any other open item.
    const shouldOpen = !selectedItem.classList.contains("is-open");

    // This is a single-open accordion, so selecting one item closes the rest.
    accordionItems.forEach((item) => {
      if (item !== selectedItem) closeItem(item);
    });
    if (shouldOpen) {
      openItem(selectedItem);
    } else {
      closeItem(selectedItem);
    }
  }

  // Each question button controls the accordion item that contains it.
  accordionItems.forEach((item) => {
    const button = item.querySelector(".accordion__button");
    button?.addEventListener("click", () => toggleItem(item));
  });
}
