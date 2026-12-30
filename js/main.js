/* ==========================================================================
   Sai Karthik Kumar — Graphic Design Portfolio Application Logic
   Hash Router | Category Views | Filterable Archive | Lightbox | UX
   ========================================================================== */

(() => {
  const config = window.SITE_CONFIG;
  const categories = window.PORTFOLIO_CATEGORIES;
  const assetRoot = window.ASSET_ROOT;

  function buildAssetPath(rootPath, folderName, fileName) {
    const cleanRoot = (rootPath || assetRoot).replace(/\/+$/, "");
    return `${cleanRoot}/${encodeURIComponent(folderName)}/${encodeURIComponent(fileName)}`;
  }

  const allItems = [];
  categories.forEach((cat) => {
    const catRoot = cat.customRoot || assetRoot;
    cat.enrichedItems = cat.items.map((item, idx) => {
      const enriched = {
        ...item,
        indexInCategory: idx,
        categoryId: cat.id,
        categoryTitle: cat.title,
        folderName: cat.folderName,
        layout: cat.layout,
        isTransparent: cat.isTransparent,
        src: buildAssetPath(catRoot, cat.folderName, item.file),
        displayPath: `${catRoot.replace(/^\.\//, "")}/${cat.folderName}/${item.file}`
      };
      allItems.push(enriched);
      return enriched;
    });
  });

  const state = {
    activeFilter: "all",
    surface: "studio",
    lightboxList: [],
    lightboxIndex: 0,
    lightboxZoomed: false,
    lightboxLightBg: false
  };

  const views = {
    home: document.getElementById("view-home"),
    work: document.getElementById("view-work"),
    category: document.getElementById("view-category")
  };

  const els = {
    dropdownWrap: document.querySelector(".nav-dropdown"),
    dropdownTrigger: document.querySelector(".nav-dropdown-trigger"),
    dropdownMenu: document.getElementById("categories-dropdown-menu"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    menuToggle: document.getElementById("menu-toggle"),
    drawerClose: document.getElementById("drawer-close"),
    mobileCategoryLinks: document.getElementById("mobile-category-links"),
    featuredGrid: document.getElementById("featured-grid"),
    categoryDirectory: document.getElementById("category-directory"),
    workFilterBar: document.getElementById("work-filter-bar"),
    workGallery: document.getElementById("work-gallery"),
    workActiveBanner: document.getElementById("work-active-banner"),
    categoryBreadcrumb: document.getElementById("category-breadcrumb"),
    categoryHeader: document.getElementById("category-header"),
    categoryToolbar: document.getElementById("category-toolbar"),
    categoryGallery: document.getElementById("category-gallery"),
    categoryPager: document.getElementById("category-pager"),
    lightbox: document.getElementById("lightbox"),
    lightboxStage: document.getElementById("lightbox-stage"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxTitle: document.getElementById("lightbox-title"),
    lightboxCategory: document.getElementById("lightbox-category"),
    lightboxDescription: document.getElementById("lightbox-description"),
    lightboxFilename: document.getElementById("lightbox-filename"),
    lightboxCounter: document.getElementById("lightbox-counter"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxZoom: document.getElementById("lightbox-zoom"),
    lightboxBgToggle: document.getElementById("lightbox-bg-toggle")
  };

  function hydrateProfile() {
    document.querySelectorAll("[data-bind]").forEach((node) => {
      const key = node.getAttribute("data-bind");
      if (config[key]) node.textContent = config[key];
    });

    const emailLink = document.getElementById("contact-email-link");
    if (emailLink && config.email) {
      emailLink.href = `mailto:${config.email}`;
      emailLink.textContent = config.email;
    }

    const totalWorks = document.getElementById("stat-total-works");
    const totalCats = document.getElementById("stat-total-categories");
    if (totalWorks) totalWorks.textContent = String(allItems.length).padStart(2, "0");
    if (totalCats) totalCats.textContent = String(categories.length).padStart(2, "0");

    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const disciplinesEl = document.getElementById("about-disciplines");
    if (disciplinesEl) {
      disciplinesEl.innerHTML = config.disciplines.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    }

    const socialsEl = document.getElementById("contact-socials");
    if (socialsEl) {
      socialsEl.innerHTML = config.socials
        .map(
          (s) =>
            `<a class="social-pill" href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} &nearr;</a>`
        )
        .join("");
    }

    const linkedInEntry = config.socials.find((s) => s.label.toLowerCase() === "linkedin");
    const heroLinkedInBtn = document.getElementById("hero-linkedin-btn");
    if (heroLinkedInBtn && linkedInEntry) {
      heroLinkedInBtn.href = linkedInEntry.url;
    }
  }

  function populateCategoryMenus() {
    els.dropdownMenu.innerHTML = categories
      .map(
        (cat) => `
          <a href="#category/${cat.id}" class="dropdown-item" role="menuitem">
            <span>${escapeHtml(cat.title)}</span>
            <span class="dropdown-count">${String(cat.enrichedItems.length).padStart(2, "0")}</span>
          </a>`
      )
      .join("");

    els.mobileCategoryLinks.innerHTML = categories
      .map(
        (cat) => `
          <a href="#category/${cat.id}" class="mobile-cat-link">
            <span>${escapeHtml(cat.title)}</span>
            <span class="dropdown-count">${String(cat.enrichedItems.length).padStart(2, "0")}</span>
          </a>`
      )
      .join("");
  }

  function createArtworkCard(item, listRef, indexInList, options = {}) {
    const article = document.createElement("article");
    article.className = "art-card";

    const isStudio = item.layout === "studio";
    const isWeb = item.layout === "web";
    const isTransparentNonStudio = item.isTransparent && !isStudio;

    const frameClasses = ["art-frame"];
    if (isStudio) frameClasses.push("is-studio");
    if (isTransparentNonStudio) frameClasses.push("is-transparent");

    const chromeHtml = isWeb
      ? `<div class="web-chrome" aria-hidden="true">
           <span class="web-dot"></span><span class="web-dot"></span><span class="web-dot"></span>
           <span class="web-url">${escapeHtml(item.file)}</span>
         </div>`
      : "";

    const subtitle = options.showCategory ? item.categoryTitle : item.file;
    const loadingAttr = options.eager ? "eager" : "lazy";
    const priorityAttr = options.eager ? 'fetchpriority="high"' : "";

    article.innerHTML = `
      <button type="button" class="art-trigger" aria-label="Preview ${escapeAttr(item.title)}">
        ${chromeHtml}
        <div class="${frameClasses.join(" ")}">
          <img src="${escapeAttr(item.src)}" alt="${escapeAttr(item.title)} — ${escapeAttr(item.categoryTitle)}" loading="${loadingAttr}" decoding="async" ${priorityAttr} />
        </div>
        <div class="art-caption">
          <div>
            <h3 class="art-title">${escapeHtml(item.title)}</h3>
            <p class="art-sub">${escapeHtml(subtitle)}</p>
          </div>
          <span class="art-open-icon" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </div>
      </button>
    `;

    const img = article.querySelector("img");
    img.addEventListener("error", () => {
      const frame = article.querySelector(".art-frame");
      frame.classList.remove("is-studio", "is-transparent");
      frame.innerHTML = `<div class="asset-fallback"><span>Artwork file not found at expected path:</span><code>${escapeHtml(item.displayPath)}</code></div>`;
    });

    article.querySelector(".art-trigger").addEventListener("click", () => {
      openLightbox(listRef, indexInList);
    });

    return article;
  }

  function renderHomeSections() {
    const featuredItems = allItems.filter((item) => item.featured);
    els.featuredGrid.innerHTML = "";
    els.featuredGrid.className = `featured-grid surface-${state.surface}`;
    featuredItems.forEach((item, idx) => {
      els.featuredGrid.appendChild(createArtworkCard(item, featuredItems, idx, { showCategory: true, eager: idx < 3 }));
    });

    els.categoryDirectory.innerHTML = "";
    categories.forEach((cat) => {
      const count = cat.enrichedItems.length;
      const cover = cat.enrichedItems[0];
      const card = document.createElement("a");
      card.href = `#category/${cat.id}`;
      card.className = "cat-card reveal";

      const mediaClass = cat.layout === "studio" ? "cat-card-media is-studio" : "cat-card-media is-photo";
      const mediaHtml = cover
        ? `<div class="${mediaClass}"><img src="${escapeAttr(cover.src)}" alt="${escapeAttr(cat.title)} preview" loading="lazy" decoding="async" /></div>`
        : `<div class="cat-card-media"><div class="cat-card-empty-preview"><span>No files yet</span></div></div>`;

      card.innerHTML = `
        ${mediaHtml}
        <div class="cat-card-body">
          <div class="cat-card-top">
            <h3 class="cat-card-title">${escapeHtml(cat.title)}</h3>
            <span class="cat-card-count">${count} ${count === 1 ? "file" : "files"}</span>
          </div>
          <p class="cat-card-desc">${escapeHtml(cat.description)}</p>
          <span class="cat-card-folder">${escapeHtml((cat.customRoot || assetRoot).replace(/^\.\//, ""))}/${escapeHtml(cat.folderName)}/</span>
        </div>
      `;

      const img = card.querySelector("img");
      if (img && cover) {
        img.addEventListener("error", () => {
          img.parentElement.innerHTML = `<div class="cat-card-empty-preview"><span>Image not found</span></div>`;
        });
      }

      els.categoryDirectory.appendChild(card);
    });
  }

  function renderWorkFilterBar() {
    const pills = [
      { id: "all", label: "All Work", count: allItems.length },
      ...categories.map((c) => ({ id: c.id, label: c.title, count: c.enrichedItems.length }))
    ];

    els.workFilterBar.innerHTML = pills
      .map(
        (pill) => `
          <button type="button" class="filter-pill ${state.activeFilter === pill.id ? "is-active" : ""}" role="tab" aria-selected="${state.activeFilter === pill.id}" data-filter="${pill.id}">
            ${escapeHtml(pill.label)} (${pill.count})
          </button>`
      )
      .join("");

    els.workFilterBar.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.getAttribute("data-filter");
        renderWorkView();
      });
    });
  }

  function renderWorkView() {
    renderWorkFilterBar();
    els.workGallery.innerHTML = "";

    if (state.activeFilter === "all") {
      els.workActiveBanner.classList.add("is-hidden");
      const grid = document.createElement("div");
      grid.className = `gallery-masonry surface-${state.surface}`;
      allItems.forEach((item, idx) => {
        grid.appendChild(createArtworkCard(item, allItems, idx, { showCategory: true }));
      });
      els.workGallery.appendChild(grid);
      return;
    }

    const activeCat = categories.find((c) => c.id === state.activeFilter);
    if (!activeCat) return;

    els.workActiveBanner.classList.remove("is-hidden");
    els.workActiveBanner.innerHTML = `
      <div>
        <strong>${escapeHtml(activeCat.title)}</strong>
        <span style="color: var(--text-secondary); margin-left: 10px; font-size: 0.9rem;">${escapeHtml(activeCat.description)}</span>
      </div>
      <a href="#category/${activeCat.id}" class="text-link">Open dedicated page &rarr;</a>
    `;

    const grid = document.createElement("div");
    grid.className = `${getLayoutClass(activeCat.layout)} surface-${state.surface}`;
    activeCat.enrichedItems.forEach((item, idx) => {
      grid.appendChild(createArtworkCard(item, activeCat.enrichedItems, idx));
    });
    els.workGallery.appendChild(grid);
  }

  function renderCategoryPage(categoryId) {
    const catIndex = categories.findIndex((c) => c.id === categoryId);
    const cat = categories[catIndex];
    if (!cat) {
      window.location.hash = "#work";
      return;
    }

    els.categoryBreadcrumb.innerHTML = `<a href="#home">Home</a><span>/</span><a href="#work">Work</a><span>/</span><span>${escapeHtml(cat.title)}</span>`;

    const catFolderDisplay = `${(cat.customRoot || assetRoot).replace(/^\.\//, "")}/${cat.folderName}/`;
    els.categoryHeader.innerHTML = `
      <div>
        <p class="eyebrow">Category ${String(catIndex + 1).padStart(2, "0")} / ${String(categories.length).padStart(2, "0")}</p>
        <h1 class="page-title">${escapeHtml(cat.title)}</h1>
        <p class="page-lead">${escapeHtml(cat.description)}</p>
      </div>
      <div class="category-meta-chips">
        <span class="meta-chip">${cat.enrichedItems.length} ${cat.enrichedItems.length === 1 ? "Asset" : "Assets"}</span>
        <span class="meta-chip">${escapeHtml(catFolderDisplay)}</span>
      </div>
    `;

    if (cat.isTransparent && cat.enrichedItems.length > 0) {
      els.categoryToolbar.classList.remove("is-hidden");
    } else {
      els.categoryToolbar.classList.add("is-hidden");
    }

    els.categoryGallery.innerHTML = "";
    const grid = document.createElement("div");
    grid.className = `${getLayoutClass(cat.layout)} surface-${state.surface}`;
    cat.enrichedItems.forEach((item, idx) => {
      grid.appendChild(createArtworkCard(item, cat.enrichedItems, idx, { eager: idx < 4 }));
    });
    els.categoryGallery.appendChild(grid);

    const prevCat = categories[(catIndex - 1 + categories.length) % categories.length];
    const nextCat = categories[(catIndex + 1) % categories.length];
    els.categoryPager.innerHTML = `
      <a href="#category/${prevCat.id}" class="pager-card prev">
        <span class="pager-label">&larr; Previous Category</span>
        <span class="pager-title">${escapeHtml(prevCat.title)}</span>
      </a>
      <a href="#category/${nextCat.id}" class="pager-card next">
        <span class="pager-label">Next Category &rarr;</span>
        <span class="pager-title">${escapeHtml(nextCat.title)}</span>
      </a>
    `;
  }

  function getLayoutClass(layout) {
    switch (layout) {
      case "studio": return "gallery-studio";
      case "web": return "gallery-web";
      case "spotlight": return "gallery-spotlight";
      default: return "gallery-masonry";
    }
  }

  function handleRoute() {
    closeDropdown();
    closeMobileDrawer();

    const rawHash = window.location.hash || "#home";
    const hash = rawHash.replace(/^#/, "");

    Object.values(views).forEach((v) => v.classList.add("is-hidden"));
    document.querySelectorAll(".nav-link[data-nav]").forEach((l) => l.classList.remove("is-active"));

    if (hash.startsWith("category/")) {
      const slug = hash.slice("category/".length);
      views.category.classList.remove("is-hidden");
      renderCategoryPage(slug);
      document.querySelector('.nav-link[data-nav="work"]')?.classList.add("is-active");
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    if (hash === "work") {
      views.work.classList.remove("is-hidden");
      renderWorkView();
      document.querySelector('.nav-link[data-nav="work"]')?.classList.add("is-active");
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    views.home.classList.remove("is-hidden");
    const activeNavKey = hash === "about" || hash === "contact" ? hash : "home";
    document.querySelector(`.nav-link[data-nav="${activeNavKey}"]`)?.classList.add("is-active");

    if (hash === "about" || hash === "contact" || hash === "featured-work") {
      const target = document.getElementById(hash);
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    observeReveals();
  }

  function setSurface(mode) {
    state.surface = mode;
    document.querySelectorAll(".seg-btn[data-surface]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-surface") === mode);
    });
    document.querySelectorAll(".featured-grid, .gallery-masonry, .gallery-studio, .gallery-web, .gallery-spotlight").forEach((el) => {
      el.classList.remove("surface-studio", "surface-dark", "surface-light");
      el.classList.add(`surface-${mode}`);
    });
  }

  document.querySelectorAll(".seg-btn[data-surface]").forEach((btn) => {
    btn.addEventListener("click", () => setSurface(btn.getAttribute("data-surface")));
  });

  function openLightbox(list, index) {
    state.lightboxList = list;
    state.lightboxIndex = index;
    state.lightboxZoomed = false;
    const item = list[index];
    state.lightboxLightBg = Boolean(item && item.isTransparent);
    updateLightboxContent();
    els.lightbox.classList.add("is-open");
    els.lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    els.lightboxClose.focus();
  }

  function closeLightbox() {
    els.lightbox.classList.remove("is-open");
    els.lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function updateLightboxContent() {
    const item = state.lightboxList[state.lightboxIndex];
    if (!item) return;

    els.lightboxImg.src = item.src;
    els.lightboxImg.alt = `${item.title} — ${item.categoryTitle}`;
    els.lightboxTitle.textContent = item.title;
    els.lightboxCategory.textContent = item.categoryTitle;
    els.lightboxDescription.textContent = item.note || "";
    els.lightboxFilename.textContent = item.file;
    els.lightboxCounter.textContent = `${String(state.lightboxIndex + 1).padStart(2, "0")} / ${String(state.lightboxList.length).padStart(2, "0")}`;

    els.lightboxStage.classList.toggle("is-zoomed", state.lightboxZoomed);
    els.lightboxZoom.classList.toggle("is-active", state.lightboxZoomed);
    els.lightboxStage.classList.toggle("is-light", state.lightboxLightBg);
    els.lightboxBgToggle.classList.toggle("is-active", state.lightboxLightBg);

    const hasMultiple = state.lightboxList.length > 1;
    els.lightboxPrev.style.display = hasMultiple ? "inline-flex" : "none";
    els.lightboxNext.style.display = hasMultiple ? "inline-flex" : "none";
  }

  function stepLightbox(delta) {
    if (state.lightboxList.length <= 1) return;
    state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxList.length) % state.lightboxList.length;
    state.lightboxZoomed = false;
    updateLightboxContent();
  }

  els.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  els.lightboxNext.addEventListener("click", () => stepLightbox(1));
  els.lightboxClose.addEventListener("click", closeLightbox);
  els.lightbox.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);

  els.lightboxZoom.addEventListener("click", () => {
    state.lightboxZoomed = !state.lightboxZoomed;
    els.lightboxStage.classList.toggle("is-zoomed", state.lightboxZoomed);
    els.lightboxZoom.classList.toggle("is-active", state.lightboxZoomed);
  });

  els.lightboxBgToggle.addEventListener("click", () => {
    state.lightboxLightBg = !state.lightboxLightBg;
    els.lightboxStage.classList.toggle("is-light", state.lightboxLightBg);
    els.lightboxBgToggle.classList.toggle("is-active", state.lightboxLightBg);
  });

  document.addEventListener("keydown", (e) => {
    if (els.lightbox.classList.contains("is-open")) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") stepLightbox(1);
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key.toLowerCase() === "z") els.lightboxZoom.click();
      else if (e.key.toLowerCase() === "b") els.lightboxBgToggle.click();
      return;
    }
    if (e.key === "Escape") {
      closeDropdown();
      closeMobileDrawer();
    }
  });

  let touchStartX = 0;
  els.lightboxStage.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  els.lightboxStage.addEventListener("touchend", (e) => {
    if (state.lightboxZoomed) return;
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 48) stepLightbox(diff < 0 ? 1 : -1);
  }, { passive: true });

  function closeDropdown() {
    els.dropdownWrap.classList.remove("is-open");
    els.dropdownTrigger.setAttribute("aria-expanded", "false");
  }

  els.dropdownTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = els.dropdownWrap.classList.toggle("is-open");
    els.dropdownTrigger.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!els.dropdownWrap.contains(e.target)) closeDropdown();
  });

  function openMobileDrawer() {
    els.mobileDrawer.classList.add("is-open");
    els.mobileDrawer.setAttribute("aria-hidden", "false");
    els.menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  }

  function closeMobileDrawer() {
    els.mobileDrawer.classList.remove("is-open");
    els.mobileDrawer.setAttribute("aria-hidden", "true");
    els.menuToggle.setAttribute("aria-expanded", "false");
    if (!els.lightbox.classList.contains("is-open")) document.body.classList.remove("no-scroll");
  }

  els.menuToggle.addEventListener("click", openMobileDrawer);
  els.drawerClose.addEventListener("click", closeMobileDrawer);
  els.mobileDrawer.querySelector("[data-close-drawer]").addEventListener("click", closeMobileDrawer);

  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(config.email);
        copyBtn.textContent = "Copied";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
      } catch {
        copyBtn.textContent = config.email;
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const category = document.getElementById("project-category").value;
      const message = document.getElementById("sender-message").value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please complete your name, email, and project details.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry (${category}) — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCategory: ${category}\n\n${message}`);
      window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
      formStatus.textContent = "Opening your email client with the pre-filled brief...";
    });
  }

  function observeReveals() {
    const targets = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => observer.observe(el));
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }
  function escapeAttr(str) { return escapeHtml(str); }

  hydrateProfile();
  populateCategoryMenus();
  renderHomeSections();
  handleRoute();
  window.addEventListener("hashchange", handleRoute);
})();
