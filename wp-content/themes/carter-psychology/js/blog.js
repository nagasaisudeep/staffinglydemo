(function initBlogFilters() {
  const posts = [...document.querySelectorAll(".blog-post")];
  const search = document.querySelector(".blog-search input");
  const searchForm = document.querySelector(".blog-search");
  const tagButtons = [...document.querySelectorAll(".blog-tags [data-filter]")];
  const clearFilterBtn = document.querySelector(".clear-filter");
  const emptyMsg = document.querySelector(".blog-empty");
  const pillButtons = [
    ...document.querySelectorAll(".search-pill[data-search]"),
  ];
  const searchStatus = document.createElement("p");
  searchStatus.className = "blog-search-status";
  searchStatus.setAttribute("role", "status");
  searchStatus.setAttribute("aria-live", "polite");
  searchStatus.setAttribute("aria-atomic", "true");
  searchForm?.append(searchStatus);
  const recentPosts = document.querySelector(".recent-posts");

  // Featured set and paging (client feedback SP9/SP10, 2026-11-21): a short pinned set of
  // articles sits above the list, and the rest of the list shows PAGE_SIZE articles at a time.
  const PAGE_SIZE = 9;
  const featuredSection = document.querySelector(".blog-featured");
  const featuredPosts = posts.filter((post) =>
    post.closest(".blog-featured-posts"),
  );
  const listPosts = posts.filter(
    (post) => !post.closest(".blog-featured-posts"),
  );
  const allHeading = document.querySelector(".blog-all-heading");
  const pager = document.querySelector(".blog-pagination");
  let currentPage = 1;

  function renderRecentPosts() {
    if (!recentPosts || !posts.length) return;
    const fragment = document.createDocumentFragment();
    listPosts.slice(0, 3).forEach((post) => {
      const titleLink = post.querySelector("h2 a");
      if (!titleLink) return;

      const link = document.createElement("a");
      link.href = titleLink.href;
      const picture = post.querySelector("picture")?.cloneNode(true);
      const image = picture?.querySelector("img");
      if (image) {
        image.alt = "";
        image.loading = "lazy";
        link.append(picture);
      }

      const copy = document.createElement("span");
      copy.append(document.createTextNode(titleLink.textContent.trim()));
      const meta = post.querySelector(".post-meta > span");
      if (meta) {
        const detail = document.createElement("small");
        detail.textContent = meta.textContent.replace(/\s+/g, " ").trim();
        copy.append(detail);
      }
      link.append(copy);
      fragment.append(link);
    });
    recentPosts.replaceChildren(fragment);
  }

  let selectedCategory = "";
  let selectedTag = "";
  let categoryButtons = [];

  function parseList(val) {
    if (!val) return [];
    return val
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
  }

  // Dynamically compute categories and counts from DOM posts (or fallback to search index)
  function getCategoryCounts() {
    const counts = {};
    if (posts.length > 0) {
      posts.forEach((post) => {
        const rawList = (
          post.dataset.category ||
          post.dataset.categories ||
          ""
        ).split(",");
        const seenForThisPost = new Set();
        rawList.forEach((c) => {
          const trimmed = c.trim();
          const lower = trimmed.toLowerCase();
          if (trimmed && !seenForThisPost.has(lower)) {
            seenForThisPost.add(lower);
            counts[trimmed] = (counts[trimmed] || 0) + 1;
          }
        });
      });
      return counts;
    }

    if (window.CARTER_SEARCH_INDEX) {
      window.CARTER_SEARCH_INDEX.forEach((item) => {
        if (item.category === "Article" && Array.isArray(item.blogCategories)) {
          item.blogCategories.forEach((cat) => {
            counts[cat] = (counts[cat] || 0) + 1;
          });
        }
      });
    }
    return counts;
  }

  function renderCategories() {
    const container = document.querySelector(".blog-categories");
    if (!container) return;

    const counts = getCategoryCounts();
    const sortedCategories = Object.keys(counts).sort((a, b) =>
      a.localeCompare(b),
    );

    container.innerHTML = "";
    categoryButtons = sortedCategories.map((catName) => {
      const count = counts[catName];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.filter = catName;
      const isPressed =
        Boolean(selectedCategory) &&
        selectedCategory.trim().toLowerCase() === catName.toLowerCase();
      btn.setAttribute("aria-pressed", String(isPressed));
      btn.innerHTML = `${catName}<span>(${count})</span>`;

      btn.addEventListener("click", () => {
        const val = btn.dataset.filter.trim();
        selectedCategory =
          selectedCategory.toLowerCase() === val.toLowerCase() ? "" : val;
        applyFilters();
      });

      container.appendChild(btn);
      return btn;
    });
  }

  function filterPosts() {
    const query = (search ? search.value : "").trim().toLowerCase();
    const catLower = selectedCategory.trim().toLowerCase();
    const tagLower = selectedTag.trim().toLowerCase();

    let visibleCount = 0;
    const matchingListPosts = [];
    let matchingFeatured = 0;

    posts.forEach((post) => {
      // Include visible copy and taxonomy metadata so suggested topics work too.
      const searchableText = [
        post.textContent,
        post.dataset.categories,
        post.dataset.category,
        post.dataset.tags,
        post.dataset.tag,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const textMatches = !query || searchableText.includes(query);

      // 2. Category match
      const postCategories = parseList(
        post.dataset.categories || post.dataset.category,
      );
      const categoryMatches = !catLower || postCategories.includes(catLower);

      // 3. Tag match
      const postTags = parseList(post.dataset.tags || post.dataset.tag);
      const tagMatches = !tagLower || postTags.includes(tagLower);

      const isVisible = textMatches && categoryMatches && tagMatches;
      post.hidden = !isVisible;
      if (isVisible) {
        visibleCount++;
        if (featuredPosts.includes(post)) {
          matchingFeatured++;
        } else {
          matchingListPosts.push(post);
        }
      }
    });

    // Show one page of the matching list articles at a time.
    const pageCount = Math.max(
      1,
      Math.ceil(matchingListPosts.length / PAGE_SIZE),
    );
    currentPage = Math.min(Math.max(1, currentPage), pageCount);
    const pageStart = (currentPage - 1) * PAGE_SIZE;
    matchingListPosts.forEach((post, index) => {
      post.hidden = index < pageStart || index >= pageStart + PAGE_SIZE;
    });
    if (featuredSection) featuredSection.hidden = matchingFeatured === 0;
    if (allHeading) allHeading.hidden = matchingListPosts.length === 0;
    renderPager(pageCount);

    if (emptyMsg) {
      emptyMsg.hidden = visibleCount > 0;
    }
    if (searchStatus) {
      const filtersApplied = Boolean(query || selectedCategory || selectedTag);
      const pageNote =
        matchingListPosts.length > PAGE_SIZE
          ? ` Page ${currentPage} of ${pageCount}.`
          : "";
      searchStatus.textContent =
        (filtersApplied
          ? `Showing ${visibleCount} of ${posts.length} articles.`
          : `Showing all ${posts.length} articles.`) + pageNote;
    }
    if (clearFilterBtn) {
      clearFilterBtn.hidden = !selectedCategory && !selectedTag && !query;
    }

    // Update active state attributes for categories
    categoryButtons.forEach((btn) => {
      const isPressed =
        Boolean(catLower) &&
        btn.dataset.filter.trim().toLowerCase() === catLower;
      btn.setAttribute("aria-pressed", String(isPressed));
    });

    // Update active state attributes for tags
    tagButtons.forEach((btn) => {
      const isPressed =
        Boolean(tagLower) &&
        btn.dataset.filter.trim().toLowerCase() === tagLower;
      btn.setAttribute("aria-pressed", String(isPressed));
    });

    // Update active state for suggested search pills
    pillButtons.forEach((pill) => {
      const term = pill.dataset.search.trim().toLowerCase();
      const isActive = query === term;
      pill.classList.toggle("is-active", isActive);
      pill.setAttribute("aria-pressed", String(isActive));
    });

    // Sync state to URL query parameters without reloading
    if (window.history && window.history.replaceState) {
      const params = new URLSearchParams();
      if (query) params.set("q", search ? search.value.trim() : query);
      if (selectedCategory) params.set("category", selectedCategory);
      if (selectedTag) params.set("tag", selectedTag);
      if (currentPage > 1) params.set("page", String(currentPage));
      const newSearch = params.toString()
        ? `?${params.toString()}`
        : window.location.pathname;
      window.history.replaceState(null, "", newSearch);
    }
  }

  // Any change to the search, category or tag starts again from the first page.
  function applyFilters() {
    currentPage = 1;
    filterPosts();
  }

  function goToPage(page) {
    currentPage = page;
    filterPosts();
    const target = allHeading && !allHeading.hidden ? allHeading : pager;
    if (!target) return;
    // Measure with offsetTop so a reveal animation's transform does not skew the target.
    let top = -120;
    for (let el = target; el; el = el.offsetParent) top += el.offsetTop;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduceMotion ? "auto" : "smooth",
    });
    if (target === allHeading) {
      allHeading.setAttribute("tabindex", "-1");
      allHeading.focus({ preventScroll: true });
    }
  }

  function renderPager(pageCount) {
    if (!pager) return;
    pager.hidden = pageCount <= 1;
    if (pageCount <= 1) {
      pager.replaceChildren();
      return;
    }
    const makeButton = (label, page, ariaLabel, className) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.setAttribute("aria-label", ariaLabel);
      if (className) {
        btn.className = className;
        btn.disabled = page < 1 || page > pageCount;
      } else if (page === currentPage) {
        btn.setAttribute("aria-current", "page");
      }
      btn.addEventListener("click", () => {
        if (page >= 1 && page <= pageCount && page !== currentPage) {
          goToPage(page);
        }
      });
      return btn;
    };
    const fragment = document.createDocumentFragment();
    fragment.append(
      makeButton(
        "Previous",
        currentPage - 1,
        "Previous page of articles",
        "blog-page-prev",
      ),
    );
    for (let page = 1; page <= pageCount; page++) {
      fragment.append(
        makeButton(String(page), page, `Page ${page} of ${pageCount}`),
      );
    }
    fragment.append(
      makeButton(
        "Next",
        currentPage + 1,
        "Next page of articles",
        "blog-page-next",
      ),
    );
    pager.replaceChildren(fragment);
  }

  // Suggested search pills click handling
  pillButtons.forEach((pill) => {
    pill.addEventListener("click", () => {
      const term = pill.dataset.search.trim();
      if (search) {
        if (search.value.trim().toLowerCase() === term.toLowerCase()) {
          search.value = "";
        } else {
          search.value = term;
        }
        applyFilters();
      }
    });
  });

  if (search) {
    search.addEventListener("input", applyFilters);
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      applyFilters();
    });
  }

  tagButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.filter.trim();
      selectedTag = selectedTag.toLowerCase() === val.toLowerCase() ? "" : val;
      applyFilters();

      // On small screens the tag controls sit below the article list. Bring the
      // updated results into view deliberately instead of leaving the browser
      // to clamp the scroll position as filtered cards collapse above the user.
      if (window.matchMedia("(max-width: 1024px)").matches) {
        const firstVisiblePost = posts.find((post) => !post.hidden);
        const target = firstVisiblePost || emptyMsg;
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 96;
          const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          window.scrollTo({
            top: Math.max(0, top),
            behavior: reduceMotion ? "auto" : "smooth",
          });
        }
      }
    });
  });

  if (clearFilterBtn) {
    clearFilterBtn.addEventListener("click", () => {
      selectedCategory = "";
      selectedTag = "";
      if (search) search.value = "";
      applyFilters();
    });
  }

  let shareToast;
  let shareToastTimer;
  function announceShareResult(message) {
    if (!shareToast) {
      shareToast = document.createElement("div");
      shareToast.className = "blog-share-toast";
      shareToast.setAttribute("role", "status");
      shareToast.setAttribute("aria-live", "polite");
      document.body.append(shareToast);
    }
    shareToast.textContent = message;
    shareToast.classList.add("is-visible");
    window.clearTimeout(shareToastTimer);
    shareToastTimer = window.setTimeout(() => {
      shareToast.classList.remove("is-visible");
    }, 2500);
  }

  document.querySelectorAll(".share-post").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const article = btn.closest("article");
      const articleLink = article?.querySelector("h2 a");
      const url = new URL(
        articleLink?.getAttribute("href") || window.location.href,
        window.location.href,
      ).href;
      const title =
        articleLink?.textContent.trim() || "Carter Psychology Center article";
      const isMobile =
        navigator.userAgentData?.mobile ||
        window.matchMedia("(pointer: coarse)").matches;
      const originalLabel = btn.getAttribute("aria-label") || "Share article";
      const showFeedback = (label) => {
        btn.setAttribute("aria-label", label);
        btn.title = label;
        window.clearTimeout(btn.feedbackTimer);
        btn.feedbackTimer = window.setTimeout(() => {
          btn.setAttribute("aria-label", originalLabel);
          btn.title = originalLabel;
        }, 2500);
      };

      // Invoke Web Share immediately within the tap event so mobile browsers
      // retain the user gesture required to open the operating-system sheet.
      if (typeof navigator.share === "function" && window.isSecureContext) {
        navigator.share({ title, text: title, url }).then(
          () => {
            showFeedback("Article shared");
            announceShareResult("Article shared.");
          },
          (error) => {
            if (error?.name !== "AbortError") {
              announceShareResult(
                "Your device could not open the share menu. Please try again in your browser.",
              );
            }
          },
        );
        return;
      }

      if (isMobile) {
        announceShareResult(
          "Native sharing requires a supported mobile browser on a secure (HTTPS) site.",
        );
        return;
      }

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          throw new Error("Clipboard API unavailable");
        }
        showFeedback("Article link copied");
        announceShareResult("Article link copied.");
      } catch {
        const field = document.createElement("textarea");
        field.value = url;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.append(field);
        field.select();
        let copied = false;
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        } finally {
          field.remove();
        }
        if (copied) {
          showFeedback("Article link copied");
          announceShareResult("Article link copied.");
        } else {
          announceShareResult("Copy the article link from the prompt.");
          window.prompt("Copy this article link:", url);
        }
      }
    });
  });

  // Initialize from URL parameters on page load
  const initialParams = new URLSearchParams(window.location.search);
  if (search && initialParams.has("q")) {
    search.value = initialParams.get("q") || "";
  }
  if (initialParams.has("category")) {
    selectedCategory = initialParams.get("category") || "";
  }
  if (initialParams.has("tag")) {
    selectedTag = initialParams.get("tag") || "";
  }
  if (initialParams.has("page")) {
    currentPage = parseInt(initialParams.get("page"), 10) || 1;
  }

  // Render dynamic categories and apply filters
  renderRecentPosts();
  renderCategories();
  filterPosts();
})();
