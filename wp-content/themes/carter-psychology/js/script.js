const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".hv2-menu");
if (!document.querySelector(".mobile-floating-call")) {
  const floatingCall = document.createElement("a");
  floatingCall.className = "mobile-floating-call";
  floatingCall.href = "tel:+19417530064";
  floatingCall.setAttribute(
    "aria-label",
    "Call Carter Psychology Center at (941) 753-0064",
  );
  floatingCall.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L8.04 9.72a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92Z"/></svg>';
  document.body.append(floatingCall);

  const footer = document.querySelector(".hv2-footer");
  if (footer && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      ([entry]) =>
        floatingCall.classList.toggle("is-hidden", entry.isIntersecting),
      { rootMargin: "0px 0px -76px 0px" },
    );
    footerObserver.observe(footer);
  }
}
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }),
  );
}
document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
  const dropdownToggle = dropdown.querySelector(".nav-dropdown-toggle");
  dropdownToggle.addEventListener("click", () => {
    const open = dropdown.classList.toggle("open");
    dropdownToggle.setAttribute("aria-expanded", String(open));
  });
  dropdown.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      dropdown.classList.remove("open");
      dropdownToggle.setAttribute("aria-expanded", "false");
    }),
  );
});
document.addEventListener("click", (event) => {
  document.querySelectorAll(".nav-dropdown.open").forEach((dropdown) => {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove("open");
      dropdown
        .querySelector(".nav-dropdown-toggle")
        .setAttribute("aria-expanded", "false");
    }
  });
});
const headerNav = document.querySelector(".hv2-nav");
const heroHeader = headerNav?.closest(".hv2-hero");
const syncFixedHeader = () => {
  const fixed = window.scrollY > 0;
  headerNav?.classList.toggle("is-fixed", fixed);
  heroHeader?.classList.toggle("has-fixed-nav", fixed);
};
syncFixedHeader();
window.addEventListener("scroll", syncFixedHeader, { passive: true });
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const openMenu = document.querySelector(".nav-menu.open"); // carter validation: return focus to the menu button
  if (openMenu && openMenu.contains(document.activeElement)) toggle?.focus();
  else if (openMenu && toggle && toggle.offsetParent !== null) toggle.focus();
  document.querySelector(".nav-menu.open")?.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  toggle?.setAttribute("aria-label", "Open menu");
  document.querySelectorAll(".nav-dropdown.open").forEach((dropdown) => {
    dropdown.classList.remove("open");
    dropdown
      .querySelector(".nav-dropdown-toggle")
      ?.setAttribute("aria-expanded", "false");
  });
});
document.querySelectorAll(".faq-item").forEach((item, index) => {
  const button = item.querySelector("button");
  const answer = item.querySelector(".answer");
  if (!button || !answer) return;
  answer.id = `faq-answer-${index}`;
  button.setAttribute("aria-controls", answer.id);
  button.setAttribute(
    "aria-expanded",
    String(item.classList.contains("active")),
  );
  answer.setAttribute(
    "aria-hidden",
    String(!item.classList.contains("active")),
  );
  answer.inert = !item.classList.contains("active"); // carter feedback-2026-11-21 W10: closed answers are not focusable
  button.addEventListener("click", () => {
    const opening = !item.classList.contains("active");
    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("active");
      const otherButton = other.querySelector("button");
      const otherAnswer = other.querySelector(".answer");
      otherButton?.setAttribute("aria-expanded", "false");
      otherAnswer?.setAttribute("aria-hidden", "true");
      if (otherAnswer) otherAnswer.inert = true;
    });
    item.classList.toggle("active", opening);
    button.setAttribute("aria-expanded", String(opening));
    answer.setAttribute("aria-hidden", String(!opening));
    answer.inert = !opening;
  });
});
const doctors = document.querySelector(".hv2-doctor-grid");
function rotateDoctors(direction) {
  if (!doctors) return;
  const card = doctors.querySelector("article");
  if (!card) return;
  const gap = parseFloat(getComputedStyle(doctors).gap) || 0;
  const step = card.offsetWidth + gap;
  const maxScroll = doctors.scrollWidth - doctors.clientWidth;
  if (direction > 0 && doctors.scrollLeft >= maxScroll - 15) {
    doctors.scrollTo({ left: 0, behavior: "smooth" });
    return;
  }
  if (direction < 0 && doctors.scrollLeft <= 15) {
    doctors.scrollTo({ left: maxScroll, behavior: "smooth" });
    return;
  }
  doctors.scrollBy({
    left: direction * step,
    behavior: "smooth",
  });
}
document.querySelectorAll(".doctor-prev").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    rotateDoctors(-1);
  });
});
document.querySelectorAll(".doctor-next").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    rotateDoctors(1);
  });
});

if (doctors) {
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let moved = false;

  doctors.addEventListener("mousedown", (e) => {
    isDragging = true;
    moved = false;
    startX = e.pageX - doctors.offsetLeft;
    startScrollLeft = doctors.scrollLeft;
    doctors.style.cursor = "grabbing";
    doctors.style.userSelect = "none";
  });

  window.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    doctors.style.cursor = "";
    doctors.style.userSelect = "";
  });

  doctors.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const x = e.pageX - doctors.offsetLeft;
    const walk = x - startX;
    if (Math.abs(walk) > 5) moved = true;
    doctors.scrollLeft = startScrollLeft - walk;
  });

  doctors.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (moved) {
        e.preventDefault();
      }
    });
  });
}
const dialog = document.querySelector(".search-dialog");
const search = document.querySelector("#page-search");
const results = document.querySelector(".search-results");
const mobileNav = document.querySelector(".hv2-nav");
const mobileMenuToggle = mobileNav?.querySelector(":scope > .menu-toggle");
const desktopSearchToggle = mobileNav?.querySelector(
  ".hv2-menu .search-toggle",
);
if (mobileNav && mobileMenuToggle && desktopSearchToggle) {
  const mobileSearchToggle = desktopSearchToggle.cloneNode(true);
  mobileSearchToggle.classList.add("mobile-search-toggle");
  mobileSearchToggle.setAttribute("aria-label", "Search the site");
  mobileNav.insertBefore(mobileSearchToggle, mobileMenuToggle);
}
const searchToggles = document.querySelectorAll(".search-toggle");
const destinations = [...document.querySelectorAll("section[id]")];
let lastActiveToggle = null;

function getSearchUrl(item) {
  const path = window.location.pathname;
  const isStaticPreview =
    window.location.protocol === "file:" || path.endsWith(".html");

  if (!isStaticPreview) {
    return item.slug || `/${item.url.replace(/\.html$/, "")}/`;
  }
  const isNested = /\/(services|providers|blog|careers)\//.test(path);
  const prefix = isNested ? "../" : "";
  return prefix + item.url;
}

const QUICK_LINKS = [
  {
    title: "Neuropsychology & Memory Care",
    url: "services/neuropsychology-memory-care.html",
    slug: "/services/neuropsychology-memory-care/",
    category: "Service",
  },
  {
    title: "Child & School Psychology",
    url: "services/child-adolescent-school.html",
    slug: "/services/child-adolescent-school/",
    category: "Service",
  },
  {
    title: "Psychotherapy & Counseling",
    url: "services/psychotherapy.html",
    slug: "/services/psychotherapy/",
    category: "Service",
  },
  {
    title: "Couples Therapy",
    url: "services/couples-therapy.html",
    slug: "/services/couples-therapy/",
    category: "Service",
  },
  {
    title: "Our Providers & Doctors",
    url: "providers.html",
    slug: "/providers/",
    category: "Page",
  },
  {
    title: "Book a Consultation",
    url: "contact.html#referral",
    slug: "/contact/#referral",
    category: "Page",
  },
];

function highlightMatch(text, query) {
  if (!query || !text) return text || "";
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}

function showResults() {
  if (!search || !results) return;
  results.replaceChildren();
  const query = search.value.trim();
  const clearBtn = dialog?.querySelector(".search-clear-btn");
  if (clearBtn) {
    clearBtn.classList.toggle("is-visible", query.length > 0);
  }

  if (!query) {
    const wrap = document.createElement("div");
    wrap.className = "search-quick-wrapper";
    const heading = document.createElement("p");
    heading.className = "search-results-group-title";
    heading.textContent = "Popular Searches & Quick Links";
    wrap.appendChild(heading);

    const pillContainer = document.createElement("div");
    pillContainer.className = "search-quick-links";
    QUICK_LINKS.forEach((item) => {
      const pill = document.createElement("a");
      pill.className = "search-quick-pill";
      pill.href = getSearchUrl(item);
      pill.textContent = item.title;
      pill.addEventListener("click", () => dialog?.close());
      pillContainer.appendChild(pill);
    });
    wrap.appendChild(pillContainer);
    results.appendChild(wrap);
    return;
  }

  const qLower = query.toLowerCase();
  let totalMatches = 0;

  // carter qa-2026-11-26 E7: pages, services and articles first, then sections of the page you are on
  const index = window.CARTER_SEARCH_INDEX || [];
  const siteMatches = [];

  index.forEach((item) => {
    const titleMatch = item.title.toLowerCase().includes(qLower);
    const descMatch = (item.description || "").toLowerCase().includes(qLower);
    const kwMatch = (item.keywords || "").toLowerCase().includes(qLower);

    if (titleMatch || descMatch || kwMatch) {
      let score = 0;
      if (titleMatch) score += 100;
      if (descMatch) score += 30;
      if (kwMatch) score += 10;
      score += { Service: 6, Page: 4, Provider: 4 }[item.category] || 0; // carter qa-2026-11-26 boost: services first on ties
      siteMatches.push({ item, score });
    }
  });

  siteMatches.sort((a, b) => b.score - a.score);

  if (siteMatches.length) {
    totalMatches += siteMatches.length;
    const group = document.createElement("div");
    group.className = "search-results-group";
    const title = document.createElement("div");
    title.className = "search-results-group-title";
    title.textContent = "Across The Site";
    group.appendChild(title);

    siteMatches.slice(0, 6).forEach(({ item }) => {
      const link = document.createElement("a");
      link.className = "search-result-item";
      link.href = getSearchUrl(item);

      const header = document.createElement("div");
      header.className = "search-result-header";

      const badge = document.createElement("span");
      badge.className = `search-result-badge badge-${item.category.toLowerCase()}`;
      badge.textContent = item.category;

      const name = document.createElement("span");
      name.className = "search-result-title";
      name.innerHTML = highlightMatch(item.title, query);

      header.append(badge, name);
      link.appendChild(header);

      if (item.description) {
        const desc = document.createElement("p");
        desc.className = "search-result-desc";
        desc.innerHTML = highlightMatch(item.description, query);
        link.appendChild(desc);
      }

      link.addEventListener("click", () => dialog?.close());
      group.appendChild(link);
    });
    results.appendChild(group);
  }

  const onPageMatches = destinations.filter((section) => {
    const text = section.textContent.toLowerCase();
    return text.includes(qLower);
  });

  if (onPageMatches.length) {
    totalMatches += onPageMatches.length;
    const group = document.createElement("div");
    group.className = "search-results-group";
    const title = document.createElement("div");
    title.className = "search-results-group-title";
    title.textContent = "On This Page";
    group.appendChild(title);

    onPageMatches.forEach((section) => {
      const link = document.createElement("a");
      link.className = "search-result-item";
      link.href = `#${section.id}`;

      const header = document.createElement("div");
      header.className = "search-result-header";

      const badge = document.createElement("span");
      badge.className = "search-result-badge badge-section";
      badge.textContent = "Section";

      const name = document.createElement("span");
      name.className = "search-result-title";
      const rawText =
        section.querySelector("h2")?.textContent.trim() ||
        section.getAttribute("aria-label") ||
        section.id.replace(/-/g, " ");
      name.innerHTML = highlightMatch(rawText, query);

      header.append(badge, name);
      link.appendChild(header);

      link.addEventListener("click", () => dialog?.close());
      group.appendChild(link);
    });
    results.appendChild(group);
  }

  if (totalMatches === 0) {
    const empty = document.createElement("div");
    empty.className = "search-results-empty";
    empty.textContent = `No matches found for “${query}”. Try a service, a provider name or a topic, or call (941) 753-0064.`;
    results.appendChild(empty);
  }
}

search?.addEventListener("input", showResults);

if (search) {
  let form = search.form;
  if (!form || !form.classList.contains("site-search-form")) {
    form = document.createElement("form");
    form.className = "site-search-form";
    form.setAttribute("role", "search");
    form.method = "get";
    form.action = "/";

    const wrap = document.createElement("div");
    wrap.className = "search-input-wrap";
    search.before(form);
    wrap.appendChild(search);

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "search-clear-btn";
    clearBtn.setAttribute("aria-label", "Clear search query");
    clearBtn.textContent = "×";
    clearBtn.addEventListener("click", () => {
      search.value = "";
      search.focus();
      showResults();
    });
    wrap.appendChild(clearBtn);

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.setAttribute("aria-label", "Search the site");
    submit.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>';
    form.append(wrap, submit);
  } else {
    let wrap = search.parentElement;
    if (!wrap || !wrap.classList.contains("search-input-wrap")) {
      wrap = document.createElement("div");
      wrap.className = "search-input-wrap";
      search.before(wrap);
      wrap.appendChild(search);
    }
    let clearBtn = wrap.querySelector(".search-clear-btn");
    if (!clearBtn) {
      clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "search-clear-btn";
      clearBtn.setAttribute("aria-label", "Clear search query");
      clearBtn.textContent = "×";
      wrap.appendChild(clearBtn);
    }
    // carter validation: the button already in the page needs the handler too.
    // stopPropagation: the results list shrinks after clearing, and the dialog's own
    // click handler would otherwise read this click as "outside" and close the search.
    clearBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      search.value = "";
      search.focus();
      showResults();
    });
  }

  form?.addEventListener("submit", (event) => {
    // carter validation: there is no separate results page, so Enter opens the first result
    event.preventDefault();
    const query = search.value.trim();
    if (!query) return;
    // carter qa-2026-11-26 E7: best page match, never an in-page section; no match opens the results page
    const topLink = results?.querySelector(".search-result-item:not([href^='#'])");
    if (topLink) window.location.assign(topLink.href);
    else window.location.assign("/?s=" + encodeURIComponent(query));
  });

  search.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const firstItem = results?.querySelector(
        ".search-result-item, .search-quick-pill",
      );
      firstItem?.focus();
    }
  });

  results?.addEventListener("keydown", (e) => {
    const items = [
      ...results.querySelectorAll(".search-result-item, .search-quick-pill"),
    ];
    const currentIndex = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown" && currentIndex < items.length - 1) {
      e.preventDefault();
      items[currentIndex + 1].focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (currentIndex === 0) {
        search.focus();
      } else if (currentIndex > 0) {
        items[currentIndex - 1].focus();
      }
    }
  });
}

searchToggles.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!dialog || !search) return;
    lastActiveToggle = btn;
    dialog.showModal();
    showResults();
    search.focus();
  });
});

const restoreSearchFocus = () => setTimeout(() => lastActiveToggle?.focus(), 0);

dialog?.addEventListener("click", (event) => {
  const bounds = dialog.getBoundingClientRect();
  const outside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;
  if (outside) dialog.close();
});
dialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  dialog.close();
  restoreSearchFocus();
});
dialog?.addEventListener("close", restoreSearchFocus);

// A single moving text node jumps when its animation restarts. Build two
// identical groups and move exactly one group-width, so the loop boundary is
// visually identical to the next frame. This supports both page and footer
// marquees without duplicating markup in every HTML file.
function setupMarquee(marquee) {
  const sourceMarkup = marquee.innerHTML.trim();
  const sourceText = marquee.textContent.replace(/\s+/g, " ").trim();
  if (!sourceMarkup || !sourceText) return;

  const screenReaderText = document.createElement("span");
  screenReaderText.className = "marquee-sr-text";
  screenReaderText.textContent = sourceText;

  const track = document.createElement("span");
  track.className = "hv2-marquee-track";
  track.setAttribute("aria-hidden", "true");

  const group = document.createElement("span");
  group.className = "hv2-marquee-group";

  const item = document.createElement("span");
  item.className = "hv2-marquee-item";
  item.innerHTML = sourceMarkup;
  group.append(item);
  track.append(group, group.cloneNode(true));

  marquee.replaceChildren(screenReaderText, track);
  marquee.classList.add("is-ready");
}

document
  .querySelectorAll(".hv2-marquee, .hv2-footer-marquee")
  .forEach(setupMarquee);

function getSectionBeginning(target) {
  if (!target) return null;
  if (target.id === "main-content") return target;
  return target.querySelector("h1, h2, h3, .center-title, legend") || target;
}

function scrollToSectionCenter(target, smooth = true) {
  if (!target) return;
  if (target.id === "main-content") {
    target.focus?.();
    return;
  }

  const nav = document.querySelector(".hv2-nav");
  const navHeight = nav ? nav.offsetHeight : 0;

  const contactFormOffsets = {
    inquiry: 32,
    "business-inquiries": 22,
    referral: 60,
  };
  const isContactFormTarget =
    document.body.classList.contains("contact-page") &&
    Object.hasOwn(contactFormOffsets, target.id);

  if (isContactFormTarget) {
    const beginning = getSectionBeginning(target);
    const targetRect = beginning.getBoundingClientRect();
    const absoluteTop = targetRect.top + window.scrollY;
    const offset = window.matchMedia("(max-width: 768px)").matches
      ? 16
      : contactFormOffsets[target.id];
    window.scrollTo({
      top: Math.max(0, absoluteTop - navHeight - offset),
      behavior: smooth ? "smooth" : "auto",
    });
    return;
  }

  const beginning = getSectionBeginning(target);
  const rect = beginning.getBoundingClientRect();
  const absoluteTop = rect.top + window.scrollY;
  const height = rect.height;
  const availableHeight = Math.max(200, window.innerHeight - navHeight);
  const offset = height > availableHeight ? 20 : (availableHeight - height) / 2;
  const targetScrollY = Math.max(0, absoluteTop - navHeight - offset);

  window.scrollTo({
    top: targetScrollY,
    behavior: smooth ? "smooth" : "auto",
  });
}

window.scrollToSectionCenter = scrollToSectionCenter;

function handleSectionRedirection() {
  if (!window.location.hash) return;
  try {
    const target = document.querySelector(window.location.hash);
    if (target) {
      if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
      }
      requestAnimationFrame(() => {
        scrollToSectionCenter(target, false);
      });
      setTimeout(() => {
        scrollToSectionCenter(target, false);
      }, 100);
      setTimeout(() => {
        scrollToSectionCenter(target, true);
      }, 300);
    }
  } catch (_) {}
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", handleSectionRedirection);
} else {
  handleSectionRedirection();
}

window.addEventListener("load", handleSectionRedirection);

window.addEventListener("hashchange", () => {
  if (!window.location.hash) return;
  try {
    const target = document.querySelector(window.location.hash);
    if (target) {
      scrollToSectionCenter(target, true);
    }
  } catch (_) {}
});

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href*="#"]');
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href || href === "#") return;

  try {
    const url = new URL(link.href, window.location.href);
    if (
      url.origin === window.location.origin &&
      url.pathname === window.location.pathname &&
      url.hash &&
      url.hash !== "#main-content"
    ) {
      const target = document.querySelector(url.hash);
      if (target) {
        event.preventDefault();
        history.pushState(null, "", url.hash);
        scrollToSectionCenter(target, true);
      }
    }
  } catch (_) {}
});

/* === 2026-11-13 enhancements (tasks CP-061, CP-065, CP-069): scroll reveal, hero stacking, provider hover cards,
   appointment form. Remove everything from this line to "end 2026-11-13 enhancements" to revert. === */
(function () {
  "use strict";
  var d = document;
  var w = window;
  var reduce = !!(w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* 1. Scroll reveal: elements below the fold fade and rise in as they enter the screen. Nothing on screen at load is touched. */
  function initReveal() {
    if (reduce || !("IntersectionObserver" in w) || !Element.prototype.animate) return;
    var root = d.querySelector("main") || d.body;
    var UNIT =
      'h2, .section-label, .center-sub, article, [class*="-card"], [class*="-visual"], [class*="-image"], [class*="-copy"] > p, [class*="-grid"] > *, [class*="-points"] > li, figure, .faq-item';
    var SKIP =
      'header, nav, footer, [class*="hero"], [class*="marquee"], .hv2-doctor-grid, [class*="carousel"], [class*="slider"], .answer, [hidden], iframe, .cp-hovercard, .sr-only, .cp-tele3d';
    var vh = w.innerHeight;
    var list = root.querySelectorAll(UNIT);
    var units = [];
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.closest(SKIP)) continue;
      if (el.parentElement && el.parentElement.closest(".cp-rv")) continue;
      var cs = w.getComputedStyle(el);
      if (cs.transform !== "none" || cs.position === "fixed" || cs.position === "sticky" || cs.display === "none" || cs.visibility === "hidden") continue;
      var r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || r.top < vh * 0.95) continue;
      el.classList.add("cp-rv");
      units.push(el);
    }
    if (!units.length) return;
    var io = new IntersectionObserver(
      function (entries) {
        var shown = 0;
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target;
          io.unobserve(el);
          var media = el.matches('[class*="-visual"], [class*="-image"], figure');
          var delay = Math.min(shown, 5) * 90;
          shown++;
          el.classList.remove("cp-rv");
          el.animate(
            media
              ? [{ opacity: 0, transform: "scale(1.04)" }, { opacity: 1, transform: "scale(1)" }]
              : [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "translateY(0)" }],
            { duration: media ? 900 : 650, delay: delay, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }
          );
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 }
    );
    units.forEach(function (el) {
      io.observe(el);
    });
    /* Safety net: if anything is still hidden when the page is printed or after a jump, show it. */
    w.addEventListener("beforeprint", function () {
      units.forEach(function (el) {
        el.classList.remove("cp-rv");
      });
    });
  }

  /* 2. Stacking: on the home page the content sheet slides up over the hero, whose photo moves slower and fades. */
  function initStack() {
    var hero = d.querySelector(".home-v2 .hv2-hero");
    if (!hero || reduce || !d.querySelector("main")) return;
    if (!(w.matchMedia && w.matchMedia("(min-width: 1025px)").matches)) return;
    d.body.classList.add("cp-stack");
    var ticking = false;
    function update() {
      ticking = false;
      var h = hero.offsetHeight || 1;
      var p = Math.max(0, Math.min(1, w.pageYOffset / h));
      hero.style.setProperty("--cp-hero-p", p.toFixed(3));
    }
    w.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          w.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* 3. Provider hover cards: hovering or focusing a linked provider name shows a small card with their photo. */
  var PROVIDERS = {
    "michael-spellman": ["Dr. Michael B. Spellman, Ph.D.", "Licensed Clinical Psychologist", "dr-michael-b-spellman"],
    "matthew-carter": ["Dr. Matthew Carter, Psy.D.", "Licensed Clinical Psychologist, Neuropsychologist & Forensic Psychologist", "dr-matthew-p-carter"],
    "debra-carter": ["Dr. Debra K. Carter, Ph.D.", "Licensed Clinical Psychologist", "dr-debra-k-carter"],
    "amy-gambow": ["Dr. Amy L. Gambow", "Licensed Clinical Psychologist", "dr-amy-l-gambow"],
    "carolina-wiebalk": ["Dr. Carolina F. Wiebalk", "Licensed Clinical Psychologist, Neuropsychologist", "dr-carolina-f-wiebalk"],
    "christine-profito": ["Dr. Christine A. Profito", "Licensed Clinical Psychologist", "dr-christine-a-profito"],
    "jared-warren": ["Dr. Jared L. Warren", "Licensed Clinical Psychologist", "dr-jared-l-warren"],
    "karim-yamout": ["Dr. Karim Z. Yamout", "Licensed Clinical Psychologist, Neuropsychologist & Forensic Psychologist", "dr-karim-z-yamout"],
    "patricia-bach": ["Dr. Patricia A. Bach", "Licensed Clinical Psychologist", "dr-patricia-a-bach"],
    "thomas-longo": ["Dr. Thomas J. Longo", "Licensed Clinical Psychologist, Neuropsychologist", "dr-thomas-j-longo"],
    "kristen-sidwell": ["Kristen L. Sidwell", "Licensed Clinical Social Worker", "kristen-l-sidwell"],
    "rachel-griffin": ["Rachel J. Griffin", "Licensed School Psychologist", "rachel-j-griffin"]
  };
  function initHoverCards() {
    if (!(w.matchMedia && w.matchMedia("(hover: hover) and (pointer: fine)").matches)) return;
    var s = d.querySelector('script[src*="/js/script.js"]');
    if (!s) return;
    var base = s.src.split("/js/script.js")[0] + "/assets/";
    var card = d.createElement("div");
    card.className = "cp-hovercard";
    card.id = "cp-hovercard";
    card.setAttribute("role", "tooltip");
    card.innerHTML = '<img alt="" width="264" height="172"><div class="cp-hc-body"><strong></strong><span></span><em>View profile →</em></div>';
    d.body.appendChild(card);
    var img = card.querySelector("img");
    var nm = card.querySelector("strong");
    var rl = card.querySelector("span");
    var current = null;
    var hideTimer = 0;

    function slugOf(a) {
      var m = /\/providers\/([a-z-]+)\/?$/.exec(a.pathname || "");
      if (!m || !PROVIDERS[m[1]]) return null;
      if (a.pathname.replace(/\/$/, "") === w.location.pathname.replace(/\/$/, "")) return null;
      if (a.querySelector("img, picture")) return null;
      var art = a.closest("article");
      if (art && art.querySelector("img")) return null;
      if (a.closest(".cp-hovercard, .search-dialog")) return null;
      return m[1];
    }
    function place(a) {
      var r = a.getBoundingClientRect();
      var cw = card.offsetWidth;
      var ch = card.offsetHeight;
      var vw = w.innerWidth;
      var vh = w.innerHeight;
      var gap = 12;
      var left = Math.max(gap, Math.min(vw - cw - gap, r.left + r.width / 2 - cw / 2));
      var top;
      if (r.top - ch - gap >= 76) {
        top = r.top - ch - gap; /* above the name */
      } else if (r.bottom + gap + ch <= vh - gap) {
        top = r.bottom + gap; /* below the name */
      } else {
        /* beside the name, so the card never covers it */
        top = Math.max(76, Math.min(vh - ch - gap, r.top + r.height / 2 - ch / 2));
        left = r.right + gap + cw <= vw - gap ? r.right + gap : Math.max(gap, r.left - gap - cw);
      }
      card.style.left = Math.round(left) + "px";
      card.style.top = Math.round(top) + "px";
    }
    function show(a, slug) {
      w.clearTimeout(hideTimer);
      var p = PROVIDERS[slug];
      if (current !== a) {
        img.onerror = function () {
          img.onerror = null;
          img.src = base + "providers/" + p[2] + ".png";
        };
        img.src = base + "optimized/providers/" + p[2] + "-406.webp";
        nm.textContent = p[0];
        rl.textContent = p[1];
        current = a;
        a.setAttribute("aria-describedby", "cp-hovercard");
      }
      place(a);
      card.classList.add("is-on");
    }
    function hide() {
      w.clearTimeout(hideTimer);
      hideTimer = w.setTimeout(function () {
        card.classList.remove("is-on");
        if (current) current.removeAttribute("aria-describedby");
        current = null;
      }, 90);
    }
    function linkFrom(t) {
      return t && t.closest ? t.closest('a[href*="/providers/"]') : null;
    }
    d.addEventListener("mouseover", function (e) {
      var a = linkFrom(e.target);
      if (!a) return;
      var slug = slugOf(a);
      if (slug) show(a, slug);
    });
    d.addEventListener("mouseout", function (e) {
      var a = linkFrom(e.target);
      if (a && a === current && !a.contains(e.relatedTarget)) hide();
    });
    d.addEventListener("focusin", function (e) {
      var a = linkFrom(e.target);
      if (!a) return;
      var slug = slugOf(a);
      if (slug) show(a, slug);
    });
    d.addEventListener("focusout", function (e) {
      if (linkFrom(e.target) === current) hide();
    });
    w.addEventListener("scroll", function () {
      if (current) hide();
    }, { passive: true });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && current) hide();
    });
  }

  /* 4. Appointment request form. The endpoint (the secure GHL intake) is set in the form's data-endpoint attribute.
        Nothing is sent to the website itself. Until the endpoint is set, the form asks the visitor to call. */
  function initIntake() {
    var forms = d.querySelectorAll("form[data-cp-intake]");
    Array.prototype.forEach.call(forms, function (form) {
      var msg = form.querySelector(".cp-form-msg");
      var btn = form.querySelector('button[type="submit"]');
      function say(text, isError) {
        if (!msg) return;
        msg.textContent = text;
        msg.classList.toggle("is-error", !!isError);
      }
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var bad = null;
        Array.prototype.forEach.call(form.querySelectorAll("[required]"), function (f) {
          var ok = f.type === "checkbox" ? f.checked : f.value.trim() !== "" && (f.type !== "email" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value.trim()));
          f.classList.toggle("cp-invalid", !ok);
          if (!ok && !bad) bad = f;
        });
        if (bad) {
          say(bad.type === "checkbox" ? "Please tick the box so we can contact you." : "Please fill in your name, phone and a valid email.", true);
          bad.focus();
          return;
        }
        if (form.company && form.company.value) return;
        var endpoint = form.getAttribute("data-endpoint");
        if (!endpoint) {
          say("Thank you. Online requests are being connected to our secure intake system. For now, please call (941) 753-0064 and we will schedule you right away.");
          return;
        }
        var data = {};
        Array.prototype.forEach.call(form.elements, function (f) {
          if (!f.name || f.name === "company") return;
          if (f.type === "radio" && !f.checked) return;
          data[f.name] = f.type === "checkbox" ? (f.checked ? "yes" : "no") : f.value.trim();
        });
        data.sms_consent_text = data.sms_consent === "yes" ? "Agreed on the website form to receive scheduling and appointment reminder texts from Carter Psychology Center." : "";
        data.submitted_at = new Date().toISOString();
        data.source = "Website: home page appointment request";
        data.page = w.location.pathname;
        if (btn) btn.disabled = true;
        say("Sending your request...");
        fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
          .then(function (res) {
            if (!res.ok) throw new Error("status " + res.status);
            form.reset();
            say("Thank you. Your request was received. Our team will call you during office hours.");
          })
          .catch(function () {
            say("We could not send your request. Please call (941) 753-0064.", true);
          })
          .then(function () {
            if (btn) btn.disabled = false;
          });
      });
    });
  }

  /* 5. Telehealth phone image: swings out in 3D with a short shake when it scrolls into view, then tilts gently with scroll and pointer. */
  function initTele3d() {
    var img = d.querySelector(".hv2-telehealth .hv2-tele-grid picture img");
    var sec = d.querySelector(".hv2-telehealth");
    if (!img || !sec || reduce || !("IntersectionObserver" in w)) return;
    var wrap = img.closest("picture").parentElement;
    wrap.classList.add("cp-tele3d");
    img.classList.add("cp-tele3d-img");
    var live = false;
    var px = 0;
    var py = 0;
    var ticking = false;
    function apply() {
      ticking = false;
      if (!live) return;
      var r = sec.getBoundingClientRect();
      var vh = w.innerHeight || 1;
      var p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2)));
      img.style.setProperty("--cp-ty", (p * -9 + px * 7).toFixed(2) + "deg");
      img.style.setProperty("--cp-tx", (p * 5 + py * -5).toFixed(2) + "deg");
    }
    function req() {
      if (!ticking) {
        ticking = true;
        w.requestAnimationFrame(apply);
      }
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          io.disconnect();
          img.classList.add("cp-pop");
          img.addEventListener(
            "animationend",
            function () {
              img.classList.remove("cp-pop");
              img.classList.add("cp-live");
              live = true;
              apply();
            },
            { once: true }
          );
        });
      },
      { threshold: 0.35 }
    );
    io.observe(img);
    w.addEventListener("scroll", req, { passive: true });
    sec.addEventListener("pointermove", function (e) {
      var r = sec.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      req();
    });
    sec.addEventListener("pointerleave", function () {
      px = 0;
      py = 0;
      req();
    });
  }

  /* 6. GHL live chat widget "Carter Website Chat". Loaded after the page has finished so it never slows the first paint. */
  function initChat() {
    if (w.__cpChatLoaded) return;
    w.__cpChatLoaded = true;
    function load() {
      var s = d.createElement("script");
      s.src = "https://widgets.leadconnectorhq.com/loader.js";
      s.setAttribute("data-resources-url", "https://widgets.leadconnectorhq.com/chat-widget/loader.js");
      s.setAttribute("data-widget-id", "6af72ffb75f0c3a520354f17");
      s.async = true;
      d.body.appendChild(s);
      d.body.classList.add("cp-chat");
    }
    if (d.readyState === "complete") w.setTimeout(load, 1500);
    else w.addEventListener("load", function () { w.setTimeout(load, 1500); });
  }

  function start() {
    try { initStack(); } catch (e1) {}
    try { initTele3d(); } catch (e5) {}
    try { initReveal(); } catch (e2) {}
    try { initHoverCards(); } catch (e3) {}
    try { initIntake(); } catch (e4) {}
    try { initChat(); } catch (e6) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", start);
  else start();
})();
/* === end 2026-11-13 enhancements === */

// carter validation: accessible names where the page markup has none
document.querySelectorAll(".hv2-brand:not([aria-label])").forEach((a) => a.setAttribute("aria-label", "Carter Psychology Center, home"));
document.querySelectorAll('.search-toggle[aria-label="Search this page"]').forEach((b) => b.setAttribute("aria-label", "Search the site"));

/* === Tools band marquee (mindoor-style), 2026-12-03 === */
(function () {
  var band = document.querySelector(".cp-toolsband");
  var list = band && band.querySelector(".cp-toolsband-cards");
  if (!list || list.dataset.marquee) return;
  list.dataset.marquee = "1";
  var all = ["<a class=\"cp-toolcard\" href=\"/tools/memory-self-check/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.500V12l3 2\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Memory Self-Check</span><span class=\"cp-toolcard-line\">Normal aging or something more? Everyday questions, private answers.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/anxiety-mood-self-check/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 19.500s-7-4.300-7-9.300A3.700 3.700 0 0 1 12 8a3.700 3.700 0 0 1 7 2.200c0 5-7 9.300-7 9.300z\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Anxiety and Mood Self-Check</span><span class=\"cp-toolcard-line\">Worry, low mood and sleep: is it time to talk to someone?</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/adult-adhd-self-check/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8.500\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"12\" cy=\"12\" r=\".800\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Adult ADHD Self-Check</span><span class=\"cp-toolcard-line\">Is an attention evaluation worth asking about?</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/child-attention-learning-checklist/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 6.500c2.500-1 5.500-1 8 .500 2.500-1.500 5.500-1.500 8-.500v11c-2.500-1-5.500-1-8 .500-2.500-1.500-5.500-1.500-8-.500z\"/><path d=\"M12 7v11\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Child Attention and Learning Checklist</span><span class=\"cp-toolcard-line\">For parents: attention, reading and school concerns.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/autism-early-signs-checklist/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 20v-7\"/><path d=\"M12 13c0-3 2-5 6-5 0 3.500-2 5-6 5z\"/><path d=\"M12 15c0-2.500-1.700-4-5-4 0 2.800 1.700 4 5 4z\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Autism Early Signs Checklist</span><span class=\"cp-toolcard-line\">For parents and adults: what to raise with a doctor.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/caregiver-strain-self-check/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 12.500s-3.500-2.100-3.500-4.600A1.900 1.900 0 0 1 12 6.800a1.900 1.900 0 0 1 3.500 1.100c0 2.500-3.500 4.600-3.500 4.600z\"/><path d=\"M4 16h3.500l3 2h4l4.500-2.500\"/><path d=\"M4 20h14\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Caregiver Strain Self-Check</span><span class=\"cp-toolcard-line\">Caring for someone? Check in on yourself.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/find-the-right-provider/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><circle cx=\"9\" cy=\"8\" r=\"3.200\"/><path d=\"M3 19c.600-3 3-4.600 6-4.600s5.400 1.600 6 4.600\"/><circle cx=\"17\" cy=\"9\" r=\"2.400\"/><path d=\"M16.500 14.600c2.400.200 4 1.600 4.500 4\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Find the Right Provider</span><span class=\"cp-toolcard-line\">Four questions to match you with a clinician.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/testing-coverage-questions/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><rect x=\"5\" y=\"4.500\" width=\"14\" height=\"16\" rx=\"2\"/><path d=\"M9 4.500h6v3H9zM8.500 12h7M8.500 16h5\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Testing and Coverage Questions</span><span class=\"cp-toolcard-line\">What to ask your plan and our office before testing.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/telehealth-location-checker/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 20.500s6-5.400 6-10a6 6 0 0 0-12 0c0 4.600 6 10 6 10z\"/><circle cx=\"12\" cy=\"10.500\" r=\"2.200\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Can I Be Seen From My Area?</span><span class=\"cp-toolcard-line\">In person or telehealth: how you can be seen.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/co-parenting-message-helper/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M4.500 6.500h15v10h-8l-4 3v-3h-3z\"/><path d=\"M8 10.500h8M8 13.500h5\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Co-Parenting Message Helper</span><span class=\"cp-toolcard-line\">Write a calm, clear message and plan parenting time.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/memory-evaluation-timeline/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 6h14M5 12h14M5 18h14\"/><circle cx=\"8\" cy=\"6\" r=\"1.600\"/><circle cx=\"14\" cy=\"12\" r=\"1.600\"/><circle cx=\"10\" cy=\"18\" r=\"1.600\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Memory Evaluation: What to Expect</span><span class=\"cp-toolcard-line\">A step-by-step guide to a memory evaluation.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>", "<a class=\"cp-toolcard\" href=\"/tools/psychologist-or-psychiatrist/\"><span class=\"cp-toolcard-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 5v14M17 5v14\"/><path d=\"M4 9l3-4 3 4M14 15l3 4 3-4\"/></svg></span><span class=\"cp-toolcard-text\"><span class=\"cp-toolcard-name\">Psychologist or Psychiatrist?</span><span class=\"cp-toolcard-line\">Which one to start with, in plain words.</span></span><span class=\"cp-toolcard-go\" aria-hidden=\"true\">Open tool</span></a>"];
  var have = {};
  list.querySelectorAll("a.cp-toolcard").forEach(function (a) { have[a.getAttribute("href")] = 1; });
  all.forEach(function (html) {
    var m = html.match(/href="([^"]+)"/);
    if (m && !have[m[1]]) { var li = document.createElement("li"); li.innerHTML = html; list.appendChild(li); }
  });
  list.querySelectorAll("a.cp-toolcard").forEach(function (a) {
    var m = (a.getAttribute("href") || "").match(/\/tools\/([^\/]+)\//);
    if (!m || a.querySelector(".cp-toolcard-photo")) return;
    var ph = document.createElement("span");
    ph.className = "cp-toolcard-photo";
    ph.innerHTML = '<img src="/wp-content/uploads/2026/12/tools/' + m[1] + '.jpg" alt="" width="640" height="800" loading="lazy" decoding="async">';
    a.insertBefore(ph, a.firstChild);
  });
  var items = Array.prototype.slice.call(list.children);
  items.forEach(function (li) {
    var c = li.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    c.querySelectorAll("a").forEach(function (a) { a.setAttribute("tabindex", "-1"); });
    list.appendChild(c);
  });
  var vp = document.createElement("div");
  vp.className = "cp-toolsband-marquee";
  list.parentNode.insertBefore(vp, list);
  vp.appendChild(list);
  band.parentNode && band.querySelector(".cp-toolsband-inner").after(vp);
  band.classList.add("is-marquee");
})();
