// This regular expression describes the basic accepted email shape:
// text, an @ symbol, a domain, a dot and a final domain suffix.
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Find the contact form and connect its validation behaviour.
export function initContactForm() {
  const form = document.querySelector(".contact__form");
  const field = form?.querySelector(".contact__field");
  const emailInput = form?.querySelector(".contact__email");

  // Exit safely if this module is used on a page without the complete form.
  if (!form || !field || !emailInput) return;

  // Keep the repeated trim-and-test steps in one clearly named helper.
  function isEmailValid() {
    return emailPattern.test(emailInput.value.trim());
  }

  // The class controls the visible design, while `aria-invalid` communicates
  // the same state to assistive technology.
  function setErrorState(isValid) {
    field.classList.toggle("is-invalid", !isValid);
    emailInput.setAttribute("aria-invalid", String(!isValid));
  }

  // Prevent this demo form from navigating away, validate it, and move focus
  // to the field when the user needs to correct an error.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = isEmailValid();
    setErrorState(isValid);
    if (!isValid) emailInput.focus();
  });

  // After an error is shown, validate while the user types so the message can
  // disappear as soon as the address becomes valid.
  emailInput.addEventListener("input", () => {
    if (field.classList.contains("is-invalid")) {
      setErrorState(isEmailValid());
    }
  });
}
