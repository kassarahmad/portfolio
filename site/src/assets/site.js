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
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 8);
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

  // ---- Hero terminal: a few commands and a small game of Snake.
  const term = document.querySelector(".term[data-term]");
  if (term) {
    let D = null;
    try {
      D = JSON.parse(term.dataset.term);
    } catch {
      /* stays static */
    }
    const body = term.querySelector(".term-body");
    const input = term.querySelector("#term-in");
    const inputRow = term.querySelector(".term-input");
    const chips = term.querySelector(".term-chips");
    const canvas = term.querySelector(".term-game");
    if (D && body && input && canvas) {
      const S = D.s;
      const fill = (tpl, k, v) => tpl.replace(`{${k}}`, v);
      const line = (parts, cls = "out") => {
        const p = document.createElement("p");
        p.className = `tl ${cls}`;
        p.dir = "auto";
        for (const part of [].concat(parts)) {
          if (typeof part === "string") p.append(part);
          else if (part.b) {
            const b = document.createElement("b");
            b.textContent = part.b;
            p.append(b);
          } else if (part.a) {
            const a = document.createElement("a");
            a.href = part.href;
            a.textContent = part.a;
            if (/^https?:/.test(part.href)) a.rel = "noopener";
            p.append(a);
          }
        }
        body.append(p);
        return p;
      };
      const echo = (text) => {
        const p = line(text, "cmd");
        const pr = document.createElement("span");
        pr.className = "pr";
        pr.setAttribute("aria-hidden", "true");
        pr.textContent = "$ ";
        p.prepend(pr);
      };
      const scroll = () => {
        body.scrollTop = body.scrollHeight;
      };
      const aliases = S.aliases || {};

      const commands = {
        help() {
          for (const [c, d] of S.help) line([{ b: c.padEnd(12, " ") }, d]);
        },
        whoami() {
          const [name, place, role, avail] = D.whoami;
          line([{ b: name }, ` · ${place}`]);
          line(role, "dim");
          line(avail, "ok");
        },
        projects() {
          line(fill(S.projectsIntro, "n", String(D.projects.length)), "dim");
          D.projects.forEach(([title, href], i) =>
            line([{ b: String(i + 1).padStart(2, "0") + "  " }, { a: title, href }]),
          );
        },
        open(arg) {
          const n = parseInt(arg, 10);
          const p = D.projects[n - 1];
          if (!p) return line(fill(S.badNumber, "n", arg || "?"), "err");
          line(fill(S.opening, "title", p[0]), "ok");
          setTimeout(() => (location.href = p[1]), 450);
        },
        skills() {
          for (const [title, items] of D.skills) {
            line({ b: title });
            line(items.join(" · "), "dim");
          }
        },
        contact() {
          for (const [label, value, href] of D.contact) line([`${label}: `, { a: value, href }]);
        },
        clear() {
          body.textContent = "";
        },
        play() {
          startGame();
        },
      };

      const run = (raw) => {
        const text = raw.trim();
        if (!text) return;
        echo(text);
        const [word, ...rest] = text.split(/\s+/);
        const key = word.toLowerCase();
        const name = commands[key] ? key : aliases[key] || aliases[word];
        if (name && commands[name]) commands[name](rest.join(" "));
        else line(fill(S.unknown, "cmd", word), "err");
        scroll();
      };

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          run(input.value);
          input.value = "";
        }
      });
      chips?.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-cmd]");
        if (!b) return;
        // Show the word in the page's language; aliases map it to the command.
        const word = b.textContent.replace("▶", "").trim();
        run(commands[word] || aliases[word] ? word : b.dataset.cmd);
      });
      body.addEventListener("click", () => {
        if (window.getSelection()?.toString()) return;
        input.focus({ preventScroll: true });
      });
      inputRow.hidden = false;
      if (chips) chips.hidden = false;

      // ---- Snake
      const ctx = canvas.getContext("2d");
      const COLS = 24;
      const ROWS = 12;
      let snake;
      let dir;
      let nextDir;
      let food;
      let score;
      let timer = null;
      let over = false;
      const css = (v) => getComputedStyle(term).getPropertyValue(v).trim();
      const place = () => {
        do food = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
        while (snake.some((s) => s.x === food.x && s.y === food.y));
      };
      const draw = () => {
        const cw = canvas.width / COLS;
        const ch = canvas.height / ROWS;
        ctx.fillStyle = "#0b1118";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(255,255,255,0.04)";
        for (let x = 0; x < COLS; x++)
          for (let y = 0; y < ROWS; y++) if ((x + y) % 2) ctx.fillRect(x * cw, y * ch, cw, ch);
        ctx.fillStyle = css("--t-hi") || "#f3c867";
        ctx.beginPath();
        ctx.arc(food.x * cw + cw / 2, food.y * ch + ch / 2, Math.min(cw, ch) * 0.36, 0, Math.PI * 2);
        ctx.fill();
        snake.forEach((s, i) => {
          ctx.fillStyle = i === 0 ? css("--t-pr") || "#ff8a63" : css("--t-ok") || "#5fd0a6";
          ctx.fillRect(s.x * cw + 1.5, s.y * ch + 1.5, cw - 3, ch - 3);
        });
        ctx.fillStyle = "#e9e2d6";
        ctx.font = `${Math.round(ch * 0.7)}px ui-monospace, monospace`;
        ctx.textAlign = "right";
        ctx.fillText(`${S.score} ${score}`, canvas.width - 8, ch * 0.85);
        if (over) {
          ctx.fillStyle = "rgba(11,17,24,0.72)";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = "#e9e2d6";
          ctx.textAlign = "center";
          ctx.font = `${Math.round(ch * 1.4)}px ui-monospace, monospace`;
          ctx.fillText(String(score), canvas.width / 2, canvas.height / 2 + ch * 0.5);
        }
      };
      const step = () => {
        dir = nextDir;
        const head = { x: (snake[0].x + dir.x + COLS) % COLS, y: (snake[0].y + dir.y + ROWS) % ROWS };
        if (snake.some((s) => s.x === head.x && s.y === head.y)) {
          over = true;
          clearInterval(timer);
          timer = null;
          line(fill(S.gameOver, "n", String(score)), "err");
          scroll();
          draw();
          return;
        }
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          score++;
          place();
          clearInterval(timer);
          timer = setInterval(step, Math.max(70, 150 - score * 4));
        } else snake.pop();
        draw();
      };
      const resize = () => {
        const w = Math.round(canvas.getBoundingClientRect().width * (window.devicePixelRatio || 1));
        if (w > 0) {
          canvas.width = w;
          canvas.height = Math.round(w / 2);
        }
      };
      const startGame = () => {
        canvas.hidden = false;
        resize();
        snake = [
          { x: 6, y: 6 },
          { x: 5, y: 6 },
          { x: 4, y: 6 },
        ];
        dir = nextDir = { x: 1, y: 0 };
        score = 0;
        over = false;
        place();
        draw();
        clearInterval(timer);
        timer = setInterval(step, 150);
        line(S.gameStart, "ok");
        scroll();
        canvas.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
      };
      const stopGame = () => {
        clearInterval(timer);
        timer = null;
        if (!canvas.hidden) {
          canvas.hidden = true;
          line(S.quit, "dim");
          scroll();
        }
      };
      const turn = (x, y) => {
        if (x === -dir.x && y === -dir.y) return;
        nextDir = { x, y };
      };
      const KEYS = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        w: [0, -1],
        s: [0, 1],
        a: [-1, 0],
        d: [1, 0],
      };
      document.addEventListener("keydown", (e) => {
        if (canvas.hidden) return;
        if (e.key === "Escape") return stopGame();
        if (over && (e.key === " " || e.key === "Enter") && document.activeElement !== input) {
          e.preventDefault();
          return startGame();
        }
        const k = KEYS[e.key] || (document.activeElement !== input && KEYS[e.key.toLowerCase()]);
        if (k && timer) {
          e.preventDefault();
          turn(k[0], k[1]);
        }
      });
      let touch = null;
      canvas.addEventListener("pointerdown", (e) => {
        touch = { x: e.clientX, y: e.clientY };
        if (over) startGame();
      });
      canvas.addEventListener("pointerup", (e) => {
        if (!touch || !timer) return;
        const dx = e.clientX - touch.x;
        const dy = e.clientY - touch.y;
        touch = null;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
        if (Math.abs(dx) > Math.abs(dy)) turn(Math.sign(dx), 0);
        else turn(0, Math.sign(dy));
      });
      window.addEventListener("resize", () => {
        if (!canvas.hidden && snake) {
          resize();
          draw();
        }
      });
    }
  }

  // ---- AI assistant: a floating chat that answers questions about Ahmad.
  const ai = document.querySelector("[data-ai]");
  if (ai && window.fetch) {
    let S = {};
    try {
      S = JSON.parse(ai.dataset.strings);
    } catch {
      /* keep defaults */
    }
    const url = ai.dataset.url;
    const launch = ai.querySelector(".ai-launch");
    const panel = ai.querySelector(".ai-panel");
    const log = ai.querySelector(".ai-log");
    const field = ai.querySelector("#ai-in");
    const send = ai.querySelector(".ai-send");
    const sugg = ai.querySelector(".ai-sugg");
    const history = [];
    let busy = false;

    const bubble = (text, who, extra = "") => {
      const p = document.createElement("p");
      p.className = `ai-msg ${who} ${extra}`.trim();
      p.dir = "auto";
      // Plain text, with https links made clickable.
      const parts = String(text).split(/(https:\/\/[^\s)]+)/g);
      for (const part of parts) {
        if (/^https:\/\//.test(part)) {
          const a = document.createElement("a");
          a.href = part.replace(/[.,;:]+$/, "");
          a.textContent = a.href;
          a.rel = "noopener";
          p.append(a);
        } else p.append(part);
      }
      log.append(p);
      log.scrollTop = log.scrollHeight;
      return p;
    };
    const setOpen = (open) => {
      panel.hidden = !open;
      launch.setAttribute("aria-expanded", String(open));
      if (open) {
        if (!log.childElementCount && S.hello) bubble(S.hello, "bot");
        field.focus();
      } else launch.focus();
    };
    const ask = async (q) => {
      const text = q.trim().slice(0, 600);
      if (!text || busy) return;
      busy = true;
      send.disabled = true;
      if (sugg) sugg.hidden = true;
      bubble(text, "me");
      history.push({ role: "user", content: text });
      const wait = bubble(S.thinking || "…", "bot", "typing");
      try {
        const r = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lang: ai.dataset.lang, messages: history.slice(-8) }),
        });
        const data = await r.json().catch(() => ({}));
        wait.remove();
        if (r.ok && data.text) {
          bubble(data.text, "bot");
          history.push({ role: "assistant", content: data.text });
        } else {
          history.pop();
          bubble(r.status === 429 ? S.rateLimited : S.error, "bot", "err");
        }
      } catch {
        wait.remove();
        history.pop();
        bubble(S.error, "bot", "err");
      }
      busy = false;
      send.disabled = false;
    };

    launch.addEventListener("click", () => setOpen(true));
    ai.querySelector(".ai-close").addEventListener("click", () => setOpen(false));
    send.addEventListener("click", () => {
      ask(field.value);
      field.value = "";
    });
    field.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        ask(field.value);
        field.value = "";
      }
    });
    field.addEventListener("input", () => {
      field.style.height = "auto";
      field.style.height = `${Math.min(field.scrollHeight, 120)}px`;
    });
    sugg?.addEventListener("click", (e) => {
      const b = e.target.closest(".ai-q");
      if (b) ask(b.textContent);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !panel.hidden) setOpen(false);
    });
    ai.hidden = false;
  }

  // ---- Technology band: moves by itself, and can be swiped or dragged by hand.
  const band = document.querySelector(".marquee-track");
  if (band) {
    let paused = false;
    let resumeAt = 0;
    let pos = band.scrollLeft;
    const half = () => band.scrollWidth / 2;
    const hold = (ms) => {
      paused = true;
      resumeAt = performance.now() + ms;
    };
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (paused && now > resumeAt) {
        paused = false;
        pos = band.scrollLeft;
      }
      if (!paused && !calm && half() > band.clientWidth) {
        pos += dt * 0.04;
        if (pos >= half()) pos -= half();
        band.scrollLeft = pos;
      }
      requestAnimationFrame(tick);
    };
    // Keep the loop seamless when someone scrolls past either end by hand.
    band.addEventListener(
      "scroll",
      () => {
        if (!paused) return;
        if (band.scrollLeft >= half()) band.scrollLeft -= half();
        else if (band.scrollLeft <= 0) band.scrollLeft += half();
      },
      { passive: true },
    );
    ["touchstart", "wheel"].forEach((ev) => band.addEventListener(ev, () => hold(2500), { passive: true }));
    // Mouse: drag to scroll.
    let drag = null;
    band.addEventListener("pointerdown", (e) => {
      hold(2500);
      if (e.pointerType === "mouse") drag = { x: e.clientX, left: band.scrollLeft };
    });
    window.addEventListener("pointermove", (e) => {
      if (!drag) return;
      band.scrollLeft = drag.left - (e.clientX - drag.x);
      hold(2500);
    });
    window.addEventListener("pointerup", () => (drag = null));
    band.addEventListener("mouseenter", () => hold(1e9));
    band.addEventListener("mouseleave", () => hold(600));
    requestAnimationFrame(tick);
  }
})();
