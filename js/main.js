// Each import brings one public initialization function into this file.
// Everything else stays private inside the component's own module.
import { initAccordion } from "./components/accordion.js";
import { initContactForm } from "./components/contact-form.js";
import { initMobileMenu } from "./components/mobile-menu.js";
import { initTabs } from "./components/tabs.js";

// The HTML loads this file with `type="module"`, so it runs after the document
// has been parsed. That means the page elements are ready when initialization
// begins. This entry file has one job: start every interactive component.
initMobileMenu();
initTabs();
initAccordion();
initContactForm();
