document.querySelectorAll(".inquiry-form").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = form.querySelector(".form-status");
    const button = form.querySelector('[type="submit"]');
    const endpoint = form.classList.contains("business-inquiry-form")
      ? window.carterForms?.businessInquiryEndpoint
      : window.carterForms?.inquiryEndpoint;
    status.hidden = false;
    if (!endpoint) {
      status.textContent =
        "Online submission is unavailable. Please call (941) 753-0064.";
      return;
    }
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Submission failed.");
      status.textContent = result.message;
      form.reset();
    } catch (error) {
      status.textContent =
        error.message ||
        "Your information could not be sent. Please call (941) 753-0064.";
    } finally {
      button.disabled = false;
    }
  });
});
