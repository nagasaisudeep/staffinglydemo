const inquiryForm = document.querySelector(".inquiry-form");
inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;
  const status = inquiryForm.querySelector(".form-status");
  status.hidden = false;
  status.textContent =
    "Online submission is not connected yet. Your inquiry has not been sent. Please call (941) 753-0064 to request an appointment.";
});
