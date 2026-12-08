document.addEventListener("DOMContentLoaded", () => {
  const API_BASE_URL = "https://homelandbuildersfe.onrender.com";

  const form = document.getElementById("footerNewsletterForm");

  const emailInput = document.getElementById("footer-email");

  const message = document.getElementById("footerNewsletterMessage");

  if (!form || !emailInput || !message) return;

  const submitButton = form.querySelector('button[type="submit"]');

  if (!submitButton) return;

  // =========================================
  // SUCCESS / ERROR MESSAGE
  // =========================================

  function showMessage(text, type) {
    message.textContent = text;

    message.className = `hl-footer-newsletter-message ${type}`;

    message.hidden = false;
  }

  // =========================================
  // NEWSLETTER SUBSCRIPTION
  // =========================================

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (submitButton.disabled) return;

    message.hidden = true;

    const email = emailInput.value.trim();

    // VALIDATION

    if (!email || !emailInput.checkValidity()) {
      showMessage("Please enter a valid email address.", "error");

      return;
    }

    // PREPARE PAYLOAD

    const payload = {
      email: email,
    };

    // LOADING STATE

    submitButton.disabled = true;

    emailInput.readOnly = true;

    submitButton.classList.add("is-loading");

    form.setAttribute("aria-busy", "true");

    try {
      const endpoint = `${API_BASE_URL}/api/newsletter/subscribe/`;

      console.log("Newsletter API:", endpoint);

      const response = await fetch(endpoint, {
        method: "POST",

        headers: {
          Accept: "application/json",

          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!result || typeof result !== "object") {
        throw new Error("Unable to connect to the server. Please try again.");
      }

      console.log("Newsletter Response Status:", response.status);

      // HANDLE API ERROR

      if (!response.ok || result.status !== true) {
        const errors = result.errors || result.data;

        const emailError = errors?.email;

        const errorMessage = Array.isArray(emailError)
          ? emailError.join(" ")
          : typeof emailError === "string"
            ? emailError
            : typeof result.message === "string"
              ? result.message
              : "Unable to subscribe. Please try again.";

        throw new Error(errorMessage);
      }

      // SUCCESS MESSAGE

      showMessage(
        result.message || "Thank you for subscribing to our newsletter!",

        "success",
      );

      form.reset();

      console.log("Newsletter subscribed successfully");
    } catch (error) {
      showMessage(
        error.message || "Something went wrong. Please try again.",

        "error",
      );

      console.error("Newsletter Subscription Error:", error.message);
    } finally {
      submitButton.disabled = false;

      emailInput.readOnly = false;

      submitButton.classList.remove("is-loading");

      form.removeAttribute("aria-busy");
    }
  });

  // ENABLE NEWSLETTER FORM

  submitButton.disabled = false;

  console.log("Footer Newsletter initialized successfully");
});
