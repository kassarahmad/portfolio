import { html, raw } from "./html.mjs";
import { LANGS } from "../i18n/ui.mjs";

// Runs before first paint so a saved theme never flashes the wrong colours.
const THEME_BOOT = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;
export const themeBootScript = THEME_BOOT;

/**
 * page: { path (without language prefix, e.g. "/projects/"), title, description, ogType, jsonLd, noindex, alternates }
 * lang: language code, or null for the language-neutral root page.
 */
const AVATAR = "/img/ahmad-avatar.webp";

/** Floating AI assistant. Hidden until site.js runs; it talks to site.assistantUrl. */
function assistant({ site, t, lang }) {
  const a = t.home.assistant;
  const strings = { ...a, error: a.error.replace("{email}", site.email) };
  return html`<div class="ai" data-ai data-url="${site.assistantUrl}" data-lang="${lang}" data-strings="${JSON.stringify(strings)}" hidden>
    <button class="ai-launch" type="button" aria-expanded="false" aria-controls="ai-panel">
      <img src="${AVATAR}" width="96" height="96" alt="${a.avatarAlt}" />
      <span>${a.open}</span>
    </button>
    <div class="ai-panel" id="ai-panel" role="dialog" aria-labelledby="ai-title" hidden>
      <div class="ai-head">
        <img src="${AVATAR}" width="96" height="96" alt="${a.avatarAlt}" />
        <div>
          <p class="ai-title" id="ai-title">${a.title}</p>
          <p class="ai-sub">${a.subtitle}</p>
        </div>
        <button class="ai-close" type="button" aria-label="${a.close}">×</button>
      </div>
      <div class="ai-log" aria-live="polite"></div>
      <div class="ai-sugg">${a.suggestions.map((q) => html`<button type="button" class="ai-q">${q}</button>`)}</div>
      <div class="ai-input">
        <label class="sr-only" for="ai-in">${a.placeholder}</label>
        <textarea id="ai-in" rows="1" maxlength="600" placeholder="${a.placeholder}"></textarea>
        <button class="ai-send" type="button" aria-label="${a.send}">↑</button>
      </div>
      <p class="ai-note">${a.note}</p>
    </div>
  </div>`;
}

export function layout({ site, t, lang, page, body }) {
  const meta = lang ? LANGS[lang] : LANGS.en;
  const title = page.title ? `${page.title} · ${site.name}` : `${site.name} · ${t.meta.homeTitle}`;
  const href = (code, p = page.path) => `/${code}${p}`;
  const abs = (p) => (site.url ? site.url + p : null);
  const canonical = lang ? abs(href(lang)) : abs("/");
  const ogImage = abs("/og.png");
  const nav = lang
    ? [
        [href(lang, "/"), t.nav.home, page.path === "/"],
        [href(lang, "/projects/"), t.nav.projects, page.path.startsWith("/projects/")],
        [href(lang, "/cv/"), t.nav.cv, page.path === "/cv/"],
        [href(lang, "/#contact"), t.nav.contact, false],
      ]
    : [];
  const alternates = page.alternates === false ? [] : Object.keys(LANGS);

  return html`<!doctype html>
    <html lang="${meta.htmlLang}" dir="${meta.dir}">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <title>${title}</title>
        <meta name="description" content="${page.description}" />
        <meta name="author" content="${site.name}" />
        ${page.noindex ? html`<meta name="robots" content="noindex" />` : ""}
        <meta name="theme-color" content="#f4eee3" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0f1720" media="(prefers-color-scheme: dark)" />
        ${canonical && !page.noindex ? html`<link rel="canonical" href="${canonical}" />` : ""}
        ${
          site.url && lang && !page.noindex
            ? html`${alternates.map((c) => html`<link rel="alternate" hreflang="${c}" href="${abs(href(c))}" />`)}<link rel="alternate" hreflang="x-default" href="${abs(href("en"))}" />`
            : ""
        }
        <meta property="og:type" content="${page.ogType || "website"}" />
        <meta property="og:title" content="${page.title || site.name}" />
        <meta property="og:description" content="${page.description}" />
        <meta property="og:site_name" content="${site.name}" />
        <meta property="og:locale" content="${meta.locale}" />
        ${canonical ? html`<meta property="og:url" content="${canonical}" />` : ""}
        ${
          ogImage
            ? html`<meta property="og:image" content="${ogImage}" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta name="twitter:card" content="summary_large_image" />`
            : ""
        }
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preload" href="/fonts/fraunces-latin-full-normal.woff2" as="font" type="font/woff2" crossorigin />
        <link rel="stylesheet" href="/assets/site.css?v=${site.version}" />
        <script>${raw(THEME_BOOT)}</script>
        <script src="/assets/site.js?v=${site.version}" defer></script>
        ${page.jsonLd ? html`<script type="application/ld+json">${raw(JSON.stringify(page.jsonLd).replaceAll("<", "\\u003c"))}</script>` : ""}
      </head>
      <body>
        <a class="skip" href="#main">${t.skip}</a>
        <header class="site-header">
          <div class="wrap">
            <a class="brand" href="${lang ? href(lang, "/") : "/"}"><span class="mark" aria-hidden="true">ak</span><span class="brand-name">${site.name}</span></a>
            ${
              lang
                ? html`<nav class="nav" id="site-nav" aria-label="${t.nav.main}">
                  <ul>
                    ${nav.map(([h, label, cur]) => html`<li><a href="${h}" ${cur ? raw('aria-current="page"') : ""}>${label}</a></li>`)}
                  </ul>
                  ${
                    alternates.length
                      ? html`<ul class="langs" aria-label="${t.nav.language}">
                        ${alternates.map(
                          (c) =>
                            html`<li><a href="${href(c)}" hreflang="${c}" lang="${c}" data-lang="${c}" ${c === lang ? raw('aria-current="true"') : ""}>${c.toUpperCase()}<span class="sr-only"> ${LANGS[c].name}</span></a></li>`,
                        )}
                      </ul>`
                      : ""
                  }
                </nav>`
                : ""
            }
            <button
              class="icon-btn"
              type="button"
              data-theme-toggle
              data-label="${t.theme.label}"
              data-change="${t.theme.change}"
              data-system="${t.theme.system}"
              data-light="${t.theme.light}"
              data-dark="${t.theme.dark}"
              aria-label="${t.theme.label}: ${t.theme.system}. ${t.theme.change}"
            >
              ${t.theme.system}
            </button>
            ${
              lang
                ? html`<button class="icon-btn menu-btn" type="button" data-menu-toggle aria-controls="site-nav" aria-expanded="false">${t.nav.menu}</button>`
                : ""
            }
          </div>
        </header>
        <main id="main" tabindex="-1">${body}</main>
        ${lang && site.assistantUrl ? assistant({ site, t, lang }) : ""}
        <footer class="site-footer">
          <div class="stripe" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
          <div class="wrap footer-grid">
            <p class="footer-name" aria-hidden="true">Ahmad<br />Kassar</p>
            <div>
              <p>${site.name} · ${t.footerLocation ?? site.location}</p>
              <p>
                <a href="mailto:${site.email}" dir="ltr">${site.email}</a> · <a href="${site.github}" rel="noopener">GitHub</a>
                ${lang ? html` · <a href="${href(lang, "/privacy/")}">${t.footer.privacy}</a>` : ""}
              </p>
              <p class="footer-note">${t.footer.built}</p>
            </div>
          </div>
        </footer>
      </body>
    </html>`;
}
