// Blog post details sidebar navigation to blog archive
const searchForm = document.querySelector(".blog-search");
const searchInput = searchForm ? searchForm.querySelector("input") : null;

function getBlogArchiveUrl(params) {
  const isWp =
    !window.location.protocol.startsWith("file:") &&
    !window.location.pathname.endsWith(".html");
  const baseUrl = isWp ? "/blog/" : "../blog.html";
  const qs = params.toString();
  return qs ? `${baseUrl}?${qs}` : baseUrl;
}

if (searchForm && searchInput) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    window.location.assign(getBlogArchiveUrl(params));
  });
}

// Dynamically render categories and counts from search index
function renderDynamicCategories() {
  const container = document.querySelector(".blog-categories");
  if (!container) return;

  const counts = {};
  if (window.CARTER_SEARCH_INDEX) {
    window.CARTER_SEARCH_INDEX.forEach((item) => {
      if (item.category === "Article" && Array.isArray(item.blogCategories)) {
        item.blogCategories.forEach((cat) => {
          counts[cat] = (counts[cat] || 0) + 1;
        });
      }
    });
  }

  const sortedCategories = Object.keys(counts).sort((a, b) =>
    a.localeCompare(b),
  );
  container.innerHTML = "";

  sortedCategories.forEach((catName) => {
    const count = counts[catName];
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.filter = catName;
    button.innerHTML = `${catName}<span>(${count})</span>`;

    button.addEventListener("click", () => {
      const params = new URLSearchParams();
      params.set("category", catName);
      window.location.assign(getBlogArchiveUrl(params));
    });

    container.appendChild(button);
  });
}

renderDynamicCategories();

// Populate Recent Posts from the real article archive instead of the static
// placeholder links that appear in the shared detail-page template.
async function renderRecentPosts() {
  const container = document.querySelector(".recent-posts");
  if (!container) return;

  const articleItems = (window.CARTER_SEARCH_INDEX || []).filter(
    (item) => item.category === "Article",
  );
  const archiveUrl = new URL(
    getBlogArchiveUrl(new URLSearchParams()),
    window.location.href,
  );
  const isWp =
    !window.location.protocol.startsWith("file:") &&
    !window.location.pathname.endsWith(".html");
  const articleUrl = (item) => new URL(isWp ? item.slug : item.url, archiveUrl);
  const currentPath = window.location.pathname.replace(/\/+$/, "");
  const makeFallback = (item) => {
    const link = document.createElement("a");
    link.href = articleUrl(item).href;
    const copy = document.createElement("span");
    copy.append(document.createTextNode(item.title));
    if (item.description) {
      const detail = document.createElement("small");
      detail.textContent = item.description;
      copy.append(detail);
    }
    link.append(copy);
    return link;
  };

  // Provide useful links immediately, then enhance them with the archive's
  // actual thumbnails and excerpts once the archive markup has loaded.
  const fallbackItems = articleItems
    .filter(
      (item) => articleUrl(item).pathname.replace(/\/+$/, "") !== currentPath,
    )
    .slice(0, 3);
  container.replaceChildren(...fallbackItems.map(makeFallback));

  try {
    const response = await fetch(archiveUrl.href, {
      credentials: "same-origin",
    });
    if (!response.ok) return;
    const archiveDocument = new DOMParser().parseFromString(
      await response.text(),
      "text/html",
    );
    const recentArticles = [...archiveDocument.querySelectorAll(".blog-post")]
      .map((post) => {
        const titleLink = post.querySelector("h2 a");
        if (!titleLink) return null;
        const matchingItem = articleItems.find(
          (item) =>
            item.title.trim().toLowerCase() ===
            titleLink.textContent.trim().toLowerCase(),
        );
        const href = matchingItem
          ? articleUrl(matchingItem)
          : new URL(titleLink.getAttribute("href"), archiveUrl);
        if (href.pathname.replace(/\/+$/, "") === currentPath) return null;
        return { post, href, title: titleLink.textContent.trim() };
      })
      .filter(Boolean)
      .slice(0, 3);

    const fragment = document.createDocumentFragment();
    recentArticles.forEach(({ post, href, title }) => {
      const link = document.createElement("a");
      link.href = href.href;
      const sourceImage = post.querySelector("picture img, img");
      if (sourceImage) {
        const image = document.createElement("img");
        image.src = new URL(sourceImage.getAttribute("src"), archiveUrl).href;
        image.alt = "";
        image.width = 98;
        image.height = 98;
        image.loading = "lazy";
        image.decoding = "async";
        link.append(image);
      }
      const copy = document.createElement("span");
      copy.append(document.createTextNode(title));
      const excerpt = post.querySelector(":scope > p");
      if (excerpt) {
        const detail = document.createElement("small");
        const text = excerpt.textContent.replace(/\s+/g, " ").trim();
        detail.textContent =
          text.length > 110 ? `${text.slice(0, 107).trim()}…` : text;
        copy.append(detail);
      }
      link.append(copy);
      fragment.append(link);
    });
    if (recentArticles.length) container.replaceChildren(fragment);
  } catch (error) {
    // Search-index links remain available if the archive cannot be fetched.
  }
}

renderRecentPosts();

// Suggested search pills navigation
document.querySelectorAll(".search-pill[data-search]").forEach((pill) => {
  pill.addEventListener("click", () => {
    const term = pill.dataset.search ? pill.dataset.search.trim() : "";
    const params = new URLSearchParams();
    if (term) params.set("q", term);
    window.location.assign(getBlogArchiveUrl(params));
  });
});

document.querySelectorAll(".blog-tags [data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const tag = button.dataset.filter ? button.dataset.filter.trim() : "";
    const params = new URLSearchParams();
    if (tag) params.set("tag", tag);
    window.location.assign(getBlogArchiveUrl(params));
  });
});
