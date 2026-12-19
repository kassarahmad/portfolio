// Progressive enhancement only: every page is complete without this file.
(() => {
  const root = document.documentElement;
  const store = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {
        /* storage unavailable */
      }
    },
  };

  // Theme: system by default, then light, then dark.
  // Labels come from data attributes so they're in the page's language.
  const order = ["system", "light", "dark"];
  const applyTheme = (mode) => {
    if (mode === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", mode);
    const btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      const d = btn.dataset;
      btn.textContent = d[mode] || mode;
      btn.setAttribute("aria-label", `${d.label || "Theme"}: ${d[mode] || mode}. ${d.change || ""}`.trim());
    }
  };
  let theme = order.includes(store.get("theme")) ? store.get("theme") : "system";
  applyTheme(theme);
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    theme = order[(order.indexOf(theme) + 1) % order.length];
    store.set("theme", theme);
    applyTheme(theme);
  });

  // Mobile navigation
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    };
    menuBtn.addEventListener("click", () => setOpen(menuBtn.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        menuBtn.focus();
      }
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  // Language switcher: remember the choice so "/" opens this language next time
  // (Netlify reads the nf_lang cookie in its language redirects).
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-lang]");
    if (a) document.cookie = `nf_lang=${a.dataset.lang}; path=/; max-age=31536000; SameSite=Lax`;
  });

  // Project directory filters. The URL (?category=) is the source of truth, so
  // direct links, refresh and back/forward all show the same selection.
  const filters = document.querySelector("[data-filters]");
  if (filters) {
    const rows = [...document.querySelectorAll("li.project-row[data-categories]")];
    const empty = document.querySelector("[data-empty]");
    const emptyText = empty?.querySelector("[data-empty-text]");
    let messages = {};
    try {
      messages = JSON.parse(empty?.dataset.messages || "{}");
    } catch {
      /* keep the generic state */
    }
    const count = document.querySelector("[data-count]");
    const chips = [...filters.querySelectorAll("button[data-filter]")];
    const valid = new Set(chips.map((c) => c.dataset.filter));
    const fromUrl = () => {
      const cat = new URL(location.href).searchParams.get("category") || "all";
      return valid.has(cat) ? cat : "all";
    };

    const apply = (cat) => {
      let shown = 0;
      for (const row of rows) {
        const match = cat === "all" || row.dataset.categories.split(" ").includes(cat);
        row.hidden = !match;
        if (match) shown++;
      }
      for (const c of chips) c.setAttribute("aria-pressed", String(c.dataset.filter === cat));
      if (empty) {
        empty.hidden = shown !== 0;
        if (emptyText) emptyText.textContent = shown === 0 ? messages[cat] || "" : "";
      }
      if (count) {
        const tpl = shown === 1 && count.dataset.countOne ? count.dataset.countOne : count.dataset.countTpl || "{n}";
        count.textContent = tpl.replace("{n}", String(shown));
      }
    };
    const select = (cat) => {
      if (!valid.has(cat)) cat = "all";
      const url = new URL(location.href);
      if (cat === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", cat);
      if (url.href !== location.href) history.pushState({ category: cat }, "", url);
      apply(cat);
    };
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      select(btn.dataset.filter);
      if (btn.closest("[data-empty]")) chips[0]?.focus();
    });
    window.addEventListener("popstate", () => apply(fromUrl()));
    filters.hidden = false;
    // An unknown ?category= is removed from the address bar instead of being kept.
    if (new URL(location.href).searchParams.has("category") && fromUrl() === "all") {
      const url = new URL(location.href);
      url.searchParams.delete("category");
      history.replaceState(null, "", url);
    }
    apply(fromUrl());
  }

  // ---- Motion: everything below is decoration. Pages work and read the same without it.
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Header gets a hairline once the page has scrolled.
  const header = document.querySelector(".site-header");
  const mosaic = document.querySelector(".mosaic");
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 8);
    if (mosaic && !calm && y < 1400) mosaic.style.setProperty("--sy", String(Math.round(y)));
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true },
  );
  onScroll();

  // Count the stat numbers up from zero the first time they are seen.
  const countUp = (el) => {
    const to = Number(el.dataset.to);
    if (!Number.isFinite(to) || calm) return;
    const start = performance.now();
    const dur = 900 + to * 40;
    const step = (now) => {
      const k = Math.min(1, (now - start) / dur);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = "0";
    requestAnimationFrame(step);
  };

  // Reveal blocks as they enter the viewport. Without IntersectionObserver, show everything.
  const revealables = [...document.querySelectorAll(".rv")];
  if (calm || !("IntersectionObserver" in window)) {
    revealables.forEach((el) => el.classList.add("in"));
  } else {
    let order = 0;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target;
          // Small stagger for items that arrive together.
          setTimeout(() => el.classList.add("in"), (order++ % 6) * 70);
          el.querySelectorAll("[data-to]").forEach(countUp);
          io.unobserve(el);
        }
        order = 0;
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    revealables.forEach((el) => io.observe(el));
  }
})();
