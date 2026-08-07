// These keys provide the standard keyboard controls for an accessible tab UI.
const navigationKeys = ["ArrowRight", "ArrowLeft", "Home", "End"];

// Find the tab interface and connect its pointer and keyboard behaviour.
export function initTabs() {
  const tabs = document.querySelector(".tabs");
  const tabList = tabs?.querySelector(".tabs__list");
  const tabButtons = tabList?.querySelectorAll(".tabs__tab");
  const tabPanels = tabs?.querySelectorAll(".tabs__panel");

  // Optional chaining (`?.`) lets the queries fail safely. If the complete tab
  // markup is not on a page, there is simply nothing for this module to start.
  if (!tabs || !tabList || !tabButtons?.length || !tabPanels?.length) return;

  // Each tab's `aria-controls` value contains the id of its matching panel.
  function getPanelForTab(tab) {
    const panelId = tab.getAttribute("aria-controls");
    return panelId ? document.getElementById(panelId) : null;
  }

  // Activating a tab keeps two states synchronized: which panel is visible and
  // which tab is selected/focusable for keyboard and screen-reader users.
  function activateTab(selectedTab) {
    if (!selectedTab || selectedTab.getAttribute("aria-selected") === "true") {
      return;
    }
    const selectedPanel = getPanelForTab(selectedTab);
    if (!selectedPanel) return;

    // Hide every panel before revealing the selected tab's panel.
    tabPanels.forEach((panel) => panel.classList.add("hidden"));
    selectedPanel.classList.remove("hidden");

    // Only the active tab remains in the normal Tab-key order. Arrow keys move
    // between the other tab buttons.
    tabButtons.forEach((tab) => {
      tab.setAttribute("aria-selected", "false");
      tab.setAttribute("tabindex", "-1");
    });

    selectedTab.setAttribute("aria-selected", "true");
    selectedTab.setAttribute("tabindex", "0");
  }

  // Work out which tab should be selected for each navigation key.
  function getNextTab(key, currentIndex) {
    switch (key) {
      case "ArrowRight":
        return tabButtons[(currentIndex + 1) % tabButtons.length];
      case "ArrowLeft":
        return tabButtons[
          (currentIndex - 1 + tabButtons.length) % tabButtons.length
        ];
      case "Home":
        return tabButtons[0];
      case "End":
        return tabButtons[tabButtons.length - 1];
      default:
        return null;
    }
  }

  // Event delegation allows one listener on the list to handle every tab.
  tabList.addEventListener("click", (event) => {
    activateTab(event.target.closest(".tabs__tab"));
  });

  // Arrow/Home/End keys both activate the destination tab and move focus.
  tabList.addEventListener("keydown", (event) => {
    if (!navigationKeys.includes(event.key)) return;
    const currentIndex = [...tabButtons].indexOf(event.target);
    if (currentIndex < 0) return;
    const nextTab = getNextTab(event.key, currentIndex);
    if (!nextTab) return;
    event.preventDefault();
    activateTab(nextTab);
    nextTab.focus();
  });

  // Give the interface a predictable initial state when the page loads.
  activateTab(tabButtons[0]);
}
