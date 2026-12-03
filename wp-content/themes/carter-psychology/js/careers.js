const jobTitle = document.querySelector("#job-title, #psychologist-title");
const jobDialog = document.querySelector(".application-dialog");
const jobPanels = [...document.querySelectorAll(".job-panel")];
const jobButtons = [...document.querySelectorAll(".job-options button")];

const jobRoutes = {
  "Licensed Psychologist": "/careers/licensed-psychologist/",
  "Licensed Clinical Social Worker":
    "/careers/licensed-clinical-social-worker/",
};

function panelFor(button) {
  const controls = button.getAttribute("aria-controls");
  return controls ? document.getElementById(controls) : null;
}

function selectJob(button) {
  const panel = panelFor(button);
  if (!panel) {
    const route = jobRoutes[button.dataset.job];
    if (route) window.location.href = route;
    return;
  }

  jobPanels.forEach((candidate) => {
    candidate.hidden = candidate !== panel;
  });
  jobButtons.forEach((candidate) => {
    candidate.setAttribute("aria-pressed", String(candidate === button));
  });
  const posSection = document.querySelector("#positions");
  if (typeof window.scrollToSectionCenter === "function" && posSection) {
    window.scrollToSectionCenter(posSection, true);
  } else {
    posSection?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
}

jobButtons.forEach((button) => {
  const panel = panelFor(button);
  button.setAttribute("aria-pressed", String(panel && !panel.hidden));
  button.addEventListener("click", () => selectJob(button));
});

const requestedJob = new URLSearchParams(window.location.search).get("job");
const requestedButton = jobButtons.find((button) => {
  const panel = panelFor(button);
  return panel?.id === requestedJob;
});
if (requestedButton) selectJob(requestedButton);

document.querySelectorAll(".apply-job").forEach((button) => {
  if (button.tagName !== "BUTTON") return;
  button.addEventListener("click", () => {
    if (!jobDialog || !jobTitle) return;
    jobDialog.querySelector("h2 span").textContent = jobTitle.textContent;
    jobDialog.showModal();
  });
});

// carter job-applications: sends the application form on the job pages to the theme endpoint
// carter/v1/job-application (inc/forms.php). Without JavaScript the form still posts normally.
// Remove everything from this line to "end carter job-applications" to revert.
(() => {
  const applyForm = document.querySelector("form[data-cp-apply]");
  if (!applyForm || typeof window.fetch !== "function") return;

  const status = applyForm.querySelector(".cp-form-msg");
  const sendButton = applyForm.querySelector('[type="submit"]');
  const callUs = "Please try again, or call (941) 753-0064.";
  let sending = false;

  // The endpoint is built from the REST link WordPress prints in the page head.
  // If that link is missing, the standard address on this site is used.
  function applyEndpoint() {
    const route = "carter/v1/job-application";
    const restLink = document.querySelector('link[rel="https://api.w.org/"]');
    if (restLink) {
      try {
        const root = new URL(restLink.getAttribute("href"), window.location.href);
        if (root.origin === window.location.origin) {
          return root.href + (root.href.endsWith("/") ? "" : "/") + route;
        }
      } catch (_) {}
    }
    return window.location.origin + "/wp-json/" + route;
  }

  function say(text, kind) {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle("is-error", kind === "error");
    status.classList.toggle("is-success", kind === "success");
  }

  // A profile link typed without "https://" would fail the browser's own check, so add it.
  const resumeLink = applyForm.querySelector('input[type="url"]');
  resumeLink?.addEventListener("change", () => {
    const value = resumeLink.value.trim();
    if (value && !/^https?:\/\//i.test(value)) resumeLink.value = "https://" + value;
  });

  applyForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || !applyForm.reportValidity()) return;
    sending = true;
    if (sendButton) sendButton.disabled = true;
    say("Sending your application…");
    try {
      const response = await fetch(applyEndpoint(), {
        method: "POST",
        headers: { Accept: "application/json" },
        credentials: "omit",
        body: new FormData(applyForm),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        say(result.message || "Your application could not be sent. " + callUs, "error");
        return;
      }
      applyForm.reset();
      say(result.message || "Thank you. Your application has been received.", "success");
    } catch (_) {
      say("Your application could not be sent. " + callUs, "error");
    } finally {
      sending = false;
      if (sendButton) sendButton.disabled = false;
    }
  });
})();
// end carter job-applications
