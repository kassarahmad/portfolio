import { html, inline, raw } from "./html.mjs";
import { diagram } from "./diagram.mjs";

export const CATEGORY_KEYS = ["full-stack", "backend", "frontend", "cloud", "ai", "open-source"];
const EVIDENCE_CLASS = {
  source: "ev",
  database: "ev",
  built: "ev built",
  thesis: "ev",
  live: "ev partial",
  partial: "ev partial",
  cv: "ev cv",
  author: "ev cv",
  unknown: "ev cv",
};
const SKILL_CLASS = { work: "ev", project: "ev built", cv: "ev cv" };

// Each project keeps the same colour on every page: its position in the full list.
const TONES = ["tomato", "green", "night", "mustard", "plum"];
const tone = (i) => `tone-${TONES[((i % TONES.length) + TONES.length) % TONES.length]}`;
const toneOf = (p, projects) => tone(Math.max(0, projects ? projects.findIndex((x) => x.slug === p.slug) : 0));
const pad = (n) => String(n).padStart(2, "0");

// Links inside a language: /<lang>/path/
export const link = (lang, p = "/") => `/${lang}${p}`;

const ev = (t, level) =>
  html`<span class="${EVIDENCE_CLASS[level] ?? "ev cv"}">${t.evidence[level] ?? t.evidence.unknown}</span>`;
const skillEv = (t, level) => html`<span class="${SKILL_CLASS[level]}">${t.skillLevel[level]}</span>`;

const section = (id, title, note, content, cls = "") =>
  html` <section class="section ${cls}" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap section-grid">
      <div class="section-head rv">
        <span class="sec-num" aria-hidden="true"></span>
        <h2 id="${id}-h">${title}</h2>
        ${note ? html`<p class="note">${note}</p>` : ""}
      </div>
      <div class="section-body">${content}</div>
    </div>
  </section>`;

function sourceLine(p, site, t) {
  if (p.repoUrl) return html`<a href="${p.repoUrl}" rel="noopener">${t.row.github}</a>`;
  if (!p.repoPath) return "";
  return site.repoUrl
    ? html`<a href="${site.repoUrl}/tree/main/${p.repoPath}" rel="noopener">${t.row.github}</a>`
    : html`<span>${t.row.repo(p.repoPath)}</span>`;
}

/** List separator: Arabic uses its own comma. */
const sep = (lang) => (lang === "ar" ? "، " : ", ");

export function projectRow(p, { site, t, lang, projects }, { headingLevel = 3, index = 0 } = {}) {
  const href = p.slug ? link(lang, `/projects/${p.slug}/`) : null;
  const titleInner = href ? html`<a class="row-link" href="${href}">${p.title}</a>` : p.title;
  const heading = headingLevel === 2 ? html`<h2>${titleInner}</h2>` : html`<h3>${titleInner}</h3>`;
  return html` <li class="project-row rv ${toneOf(p, projects)}" data-categories="${p.categories.join(" ")}">
    <span class="pr-num" aria-hidden="true">${pad(index + 1)}</span>
    <div class="pr-main">
      ${heading}
      <p>${p.summary}</p>
      <ul class="tags" aria-label="${t.row.tech}">
        ${p.stack.slice(0, 6).map((s) => html`<li dir="ltr">${s}</li>`)}
      </ul>
    </div>
    <div class="project-side">
      <dl>
        <dt>${t.row.status}</dt>
        <dd><span class="status ${p.repoPath || p.repoUrl ? "built" : ""}">${p.status}</span></dd>
        ${p.org ? html`<dt>${t.row.company}</dt><dd><bdi dir="ltr">${p.org}</bdi></dd>` : ""}
        <dt>${t.row.year}</dt>
        <dd><bdi dir="ltr">${p.period}</bdi></dd>
        <dt>${t.row.area}</dt>
        <dd>${p.categories.map((c) => t.categories[c]).join(sep(lang))}</dd>
        ${
          p.links?.length
            ? html`<dt>${t.row.live}</dt>
              <dd>${p.links.map((l) => html`<a href="${l.url}" rel="noopener" dir="ltr">${new URL(l.url).host}</a>`)}</dd>`
            : ""
        }
        ${p.repoPath || p.repoUrl ? html`<dt>${t.row.code}</dt><dd>${sourceLine(p, site, t)}</dd>` : ""}
      </dl>
    </div>
    <span class="pr-arrow" aria-hidden="true">↗</span>
  </li>`;
}

const timeline = (items, withEvidence, t) =>
  html` <ol class="timeline" reversed>
    ${items.map(
      (e, i) => html` <li class="rv ${tone(i + 1)}">
        <span class="when">${e.when}</span>
        <div>
          <h3>${e.title}</h3>
          <p class="org">
            ${e.org} ${withEvidence && (e.evidence === "cv" || e.evidence === "thesis") ? html` · ${ev(t, e.evidence)}` : ""}
          </p>
          ${e.points ? html`<ul>${e.points.map((p) => html`<li>${p}</li>`)}</ul>` : ""}
          ${e.note ? html`<p class="edu-note">${e.note}</p>` : ""}
        </div>
      </li>`,
    )}
  </ol>`;

// ---------------------------------------------------------------- home ---
function contactForm(t, lang) {
  return html`<form class="contact-form" name="contact" method="POST" action="${link(lang, "/thanks/")}" data-netlify="true" netlify-honeypot="bot-field">
    <input type="hidden" name="form-name" value="contact" />
    <input type="hidden" name="language" value="${lang}" />
    <p class="hp" aria-hidden="true"><label>${t.contact.honeypot} <input name="bot-field" tabindex="-1" autocomplete="off" /></label></p>
    <h3>${t.contact.formTitle}</h3>
    <div class="field-row">
      <div class="field"><label for="cf-name">${t.contact.name}</label><input id="cf-name" name="name" required maxlength="100" autocomplete="name" /></div>
      <div class="field"><label for="cf-email">${t.contact.email}</label><input id="cf-email" name="email" type="email" required maxlength="200" autocomplete="email" dir="ltr" /></div>
    </div>
    <div class="field"><label for="cf-company">${t.contact.company}</label><input id="cf-company" name="company" maxlength="120" autocomplete="organization" /></div>
    <div class="field"><label for="cf-message">${t.contact.message}</label><textarea id="cf-message" name="message" required minlength="10" maxlength="4000" rows="6"></textarea></div>
    <p class="legend-line">${t.contact.consent} <a href="${link(lang, "/privacy/")}">${t.contact.privacyLink}</a></p>
    <button class="btn primary" type="submit">${t.contact.send}</button>
  </form>`;
}

/** Technologies that appear in the most projects, for the moving band on the home page. */
function topStack(projects, n = 16) {
  const count = new Map();
  for (const p of projects) for (const x of p.stack) count.set(x, (count.get(x) || 0) + 1);
  return [...count.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n)
    .map(([x]) => x);
}

/** Hero terminal. Readable as static text without JavaScript; site.js makes it interactive. */
function terminal({ t, lang, profile, skillGroups, projects }) {
  const tt = t.home.term;
  const data = {
    s: tt,
    whoami: [profile.name, profile.location, profile.role, profile.availability],
    projects: projects.filter((p) => p.slug).map((p) => [p.title, link(lang, `/projects/${p.slug}/`)]),
    skills: skillGroups.map((g) => [g.title, g.items.map((i) => i[0])]),
    contact: [
      [t.home.labels.email, profile.email, `mailto:${profile.email}`],
      [t.home.labels.phone, profile.phone, `tel:${profile.phone.replaceAll(" ", "")}`],
      [t.home.labels.github, profile.github.replace("https://", ""), profile.github],
    ],
  };
  return html`<div class="term" role="region" aria-label="${tt.label}" data-term="${JSON.stringify(data)}">
    <div class="term-bar" aria-hidden="true"><span class="term-dots"><i></i><i></i><i></i></span><span class="term-title" dir="ltr">${tt.title}</span></div>
    <div class="term-body" dir="auto">
      <p class="tl cmd"><span class="pr" aria-hidden="true">$</span> whoami</p>
      <p class="tl out" dir="auto">${profile.name} · ${profile.location}</p>
      <p class="tl out dim" dir="auto">${profile.availability}</p>
      <p class="tl hint js-only" dir="auto">${tt.hint}</p>
    </div>
    <canvas class="term-game" width="480" height="240" hidden aria-hidden="true"></canvas>
    <div class="term-input" hidden>
      <span class="pr" aria-hidden="true">$</span>
      <label class="sr-only" for="term-in">${tt.input}</label>
      <input id="term-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" maxlength="60" />
    </div>
    <div class="term-chips" hidden>
      ${tt.chips.map(([cmd, label]) => html`<button type="button" class="term-chip" data-cmd="${cmd}">${label}</button>`)}
    </div>
  </div>`;
}

export function homePage(ctx) {
  const { t, lang, profile, skillGroups, experience, education, certifications, projects } = ctx;
  const featured = projects.filter((p) => p.featured);
  const stack = topStack(projects);
  const [first, ...rest] = profile.headline.split(" ");
  const stats = [
    [projects.filter((p) => p.slug).length, t.home.stats.projects],
    [projects.filter((p) => p.repoUrl).length, t.home.stats.github],
    [projects.filter((p) => p.links?.length).length, t.home.stats.live],
    [profile.languages.length, t.home.stats.spoken],
  ];
  return html`
    <section class="hero">
      <div class="wrap">
        <div class="hero-top">
          <span class="kicker">${t.home.kicker}</span>
          <p class="availability"><span class="dot" aria-hidden="true"></span>${profile.availability}</p>
        </div>
        <div class="hero-grid">
          <div class="hero-left">
            <h1 class="mega" dir="ltr"><span class="l1">${first}</span> <span class="l2">${rest.join(" ")}<span class="period" aria-hidden="true">.</span></span></h1>
            ${terminal(ctx)}
          </div>
          <figure class="portrait-card">
            <picture>
              <source srcset="/ahmad-kassar-portrait.webp" type="image/webp" />
              <img class="portrait" src="/ahmad-kassar-portrait.jpg" width="720" height="960" fetchpriority="high" decoding="async" alt="${t.home.portraitAlt}" />
            </picture>
            <figcaption class="sticker">${t.home.degree}</figcaption>
          </figure>
        </div>
        <div class="hero-foot">
          <p class="role">${profile.role}</p>
          <div>
            <p class="lede">${profile.lede}</p>
            <div class="actions">
              <a class="btn primary" href="${link(lang, "/projects/")}">${t.home.seeProjects}</a>
              <a class="btn" href="${link(lang, "/cv/")}">${t.nav.cv}</a>
              <a class="btn ghost" href="#contact">${t.home.emailMe}</a>
            </div>
            <ul class="hero-meta">
              <li>${profile.location}</li>
              <li>${t.home.degree}</li>
              <li>${t.home.spoken}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="marquee" aria-label="${t.home.stackLabel}">
      <div class="marquee-track">
        <ul>
          ${stack.map((x) => html`<li dir="ltr">${x}</li>`)}
        </ul>
        <ul aria-hidden="true">
          ${stack.map((x) => html`<li dir="ltr">${x}</li>`)}
        </ul>
      </div>
    </section>

    <div class="stats">
      <div class="wrap">
        <ul class="stat-list">
          ${stats.map(
            ([n, label], i) =>
              html`<li class="rv ${tone(i)}"><span class="stat-n" data-to="${n}">${n}</span><span class="stat-l">${label}</span></li>`,
          )}
        </ul>
      </div>
    </div>

    ${section(
      "work",
      t.home.selectedWork,
      t.home.selectedWorkNote,
      html` <ul class="project-list">
          ${featured.map((p, i) => projectRow(p, ctx, { index: i }))}
        </ul>
        <p class="more"><a class="btn" href="${link(lang, "/projects/")}">${t.home.allProjects(projects.length)}</a></p>`,
    )}
    ${section(
      "about",
      t.home.about,
      t.home.aboutKicker,
      html`<div class="prose about-prose rv">${profile.about.map((p) => html`<p>${p}</p>`)}</div>`,
    )}
    ${section(
      "skills",
      t.home.skills,
      t.home.skillsNote,
      html` <ul class="evidence-key" aria-label="Key">
          ${["work", "project", "cv"].map((k) => html`<li>${skillEv(t, k)}</li>`)}
        </ul>
        <div class="skills">
          ${skillGroups.map(
            (g, i) => html` <div class="skill-card rv ${tone(i + 1)}">
              <h3>${g.title}</h3>
              <table class="skill-table">
                <tbody>
                  ${g.items.map(
                    ([name, level, where]) => html`<tr>
                      <th scope="row">${name}</th>
                      <td>${skillEv(t, level)}<br />${where}</td>
                    </tr>`,
                  )}
                </tbody>
              </table>
            </div>`,
          )}
        </div>`,
    )}
    ${section("experience", t.home.experience, null, timeline(experience, true, t))}
    ${section(
      "education",
      t.home.education,
      null,
      html`${timeline(education, false, t)}
        <h3 class="sub-h">${t.home.certificates}</h3>
        <ul class="cert-list">
          ${certifications.map((c) => html`<li class="rv"><strong>${c.title}</strong><span>${c.org}</span></li>`)}
        </ul>`,
    )}
    ${section(
      "contact",
      t.home.contact,
      null,
      html` <p class="contact-big rv" aria-hidden="true">${t.home.contactBig}</p>
        <p class="prose">${t.home.contactIntro}</p>
        <div class="contact-grid">
          <ul class="contact-list">
            <li><span>${t.home.labels.email}</span><a href="mailto:${profile.email}" dir="ltr">${profile.email}</a></li>
            <li><span>${t.home.labels.phone}</span><a href="tel:${profile.phone.replaceAll(" ", "")}" dir="ltr">${profile.phone}</a></li>
            <li><span>${t.home.labels.github}</span><a href="${profile.github}" rel="noopener" dir="ltr">${profile.github.replace("https://", "")}</a></li>
            <li><span>${t.home.labels.based}</span>${profile.location}</li>
          </ul>
          ${contactForm(t, lang)}
        </div>`,
      "contact-band",
    )}
  `;
}

// ------------------------------------------------------------ projects ---
export function projectsPage(ctx) {
  const { t, projects } = ctx;
  const counts = Object.fromEntries(
    CATEGORY_KEYS.map((k) => [k, projects.filter((p) => p.categories.includes(k)).length]),
  );
  return html` <section class="page-head">
      <div class="wrap">
        <p class="kicker">${t.home.kicker}</p>
        <h1 class="page-title">${t.projects.title}<sup class="title-count" aria-hidden="true">${projects.length}</sup></h1>
        <p class="summary">${t.projects.summary}</p>
      </div>
    </section>
    <section class="section projects-section">
      <div class="wrap">
        <fieldset class="filters" data-filters hidden>
          <legend>${t.projects.show}</legend>
          <button class="chip" type="button" data-filter="all" aria-pressed="true"><bdi>${t.projects.all}</bdi><span class="n">${projects.length}</span></button>
          ${CATEGORY_KEYS.map(
            (k) =>
              html`<button class="chip" type="button" data-filter="${k}" aria-pressed="false"><bdi>${t.categories[k]}</bdi><span class="n">${counts[k]}</span></button>`,
          )}
        </fieldset>
        <p class="result-count" data-count aria-live="polite" data-count-tpl="${t.projects.count("{n}")}" data-count-one="${t.projects.count(1)}">${t.projects.count(projects.length)}</p>
        <div
          class="empty"
          data-empty
          data-messages="${JSON.stringify(
            Object.fromEntries(
              CATEGORY_KEYS.map((k) => [
                k,
                k === "open-source" ? t.projects.emptyOpenSource : t.projects.empty(t.categories[k]),
              ]),
            ),
          )}"
          hidden
        >
          <p data-empty-text></p>
          <button class="btn" type="button" data-filter="all">${t.projects.showAll}</button>
        </div>
        <ul class="project-list">
          ${projects.map((p, i) => projectRow(p, ctx, { headingLevel: 2, index: i }))}
        </ul>
      </div>
    </section>`;
}

// ---------------------------------------------------------- case study ---
export function casePage(ctx) {
  const { site, t, lang, p, prev, next, projects } = ctx;
  const c = t.case;
  const index = projects.findIndex((x) => x.slug === p.slug);
  const parts = [];
  parts.push(
    section(
      "overview",
      c.overview,
      null,
      html` <div class="prose">
        <p class="lead-in">${p.problem}</p>
        <h3>${c.whoFor}</h3>
        <ul>
          ${p.users.map((u) => html`<li>${u}</li>`)}
        </ul>
        <h3>${c.whatDoes}</h3>
        <ul class="feature-list">
          ${p.features.map((f) => html`<li>${inline(f)}</li>`)}
        </ul>
      </div>`,
    ),
  );

  if (p.screenshots?.length) {
    parts.push(
      section(
        "screens",
        c.screens,
        null,
        html`<div class="shots">
          ${p.screenshots.map(
            (s) => html` <figure class="shot rv">
              <img src="${s.src}" width="${s.w}" height="${s.h}" alt="${s.alt}" loading="lazy" decoding="async" />
              <figcaption>${s.caption}</figcaption>
            </figure>`,
          )}
        </div>`,
      ),
    );
  }

  if (p.diagram) {
    parts.push(
      section(
        "architecture",
        c.architecture,
        null,
        html` <figure class="diagram rv">
          <div class="diagram-scroll" dir="ltr">${diagram(p.diagram)}</div>
          <figcaption>${p.diagram.caption}</figcaption>
        </figure>`,
      ),
    );
  }

  if (p.decisions?.length) {
    parts.push(
      section(
        "decisions",
        c.decisions,
        c.decisionsNote,
        html` <div class="decisions">
            ${p.decisions.map(
              (d, i) =>
                html`<div class="decision rv ${tone(index + i + 1)}"><span class="d-num" aria-hidden="true">${pad(i + 1)}</span><h3>${d.title}</h3><p>${inline(d.body)}</p></div>`,
            )}
          </div>
          ${
            p.code
              ? html`<figure class="code-fig">
                <pre class="code" dir="ltr"><code>${p.code.text}</code></pre>
                <figcaption class="legend-line">${p.code.caption}</figcaption>
              </figure>`
              : ""
          }`,
      ),
    );
  }

  if (p.review) {
    const n = p.review.privateCount;
    parts.push(
      section(
        "review",
        c.review,
        c.reviewNote,
        html` <div class="prose">
          ${p.review.public.map((x) => html`<p class="finding">${inline(x)}</p>`)}${n ? html`<p>${c.privateFindings(n)}</p>` : ""}
        </div>`,
      ),
    );
  }

  if (p.testing || p.deployment) {
    parts.push(
      section(
        "quality",
        c.quality,
        null,
        html` <div class="prose">
          ${p.testing ? html`<h3>${c.testing}</h3><p>${inline(p.testing)}</p>` : ""}
          ${p.deployment ? html`<h3>${c.deployment}</h3><p>${inline(p.deployment)}</p>` : ""}
        </div>`,
      ),
    );
  }

  parts.push(
    section(
      "next",
      c.next,
      null,
      html` <div class="two-lists">
        <div class="prose">
          <h3>${c.limitations}</h3>
          <ul>
            ${p.limitations.map((l) => html`<li>${inline(l)}</li>`)}
          </ul>
        </div>
        ${
          p.roadmap?.length
            ? html`<div class="prose">
              <h3>${c.roadmap}</h3>
              <ul>
                ${p.roadmap.map((l) => html`<li>${inline(l)}</li>`)}
              </ul>
            </div>`
            : ""
        }
      </div>`,
    ),
  );

  const levels = [...new Set(p.ledger.map((l) => l[1]))];
  parts.push(
    section(
      "evidence",
      c.evidence,
      c.evidenceNote,
      html` <ul class="evidence-key" aria-label="Key">
          ${levels.map((k) => html`<li>${ev(t, k)}</li>`)}
        </ul>
        <div class="ledger-wrap">
          <table class="ledger">
            <thead>
              <tr>
                <th scope="col">${c.claim}</th>
                <th scope="col">${c.evidenceCol}</th>
                <th scope="col">${c.checked}</th>
              </tr>
            </thead>
            <tbody>
              ${p.ledger.map(([claim, level, how]) => html`<tr><td>${claim}</td><td>${ev(t, level)}</td><td>${how}</td></tr>`)}
            </tbody>
          </table>
        </div>
        <p class="legend-line more">${inline(p.contribution)}</p>`,
    ),
  );

  const pager = html`<nav class="pager" aria-label="${t.nav.projects}">
    <div class="wrap pager-grid">
      ${
        prev
          ? html`<a class="pager-prev ${toneOf(prev, projects)}" href="${link(lang, `/projects/${prev.slug}/`)}"><span>${c.prev}</span>${prev.title}</a>`
          : html`<span></span>`
      }
      ${
        next
          ? html`<a class="pager-next ${toneOf(next, projects)}" href="${link(lang, `/projects/${next.slug}/`)}"><span>${c.next_}</span>${next.title}</a>`
          : ""
      }
    </div>
  </nav>`;

  return html` <article class="case">
    <header class="case-head ${tone(index)}">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${link(lang, "/projects/")}">${t.nav.projects}</a><span aria-hidden="true"> / ${pad(index + 1)}</span></nav>
        <h1>${p.title}</h1>
        <p class="summary">${p.summary}</p>
        <dl class="facts">
          <div><dt>${t.row.status}</dt><dd>${p.status}</dd></div>
          ${p.org ? html`<div><dt>${t.row.company}</dt><dd><bdi dir="ltr">${p.org}</bdi></dd></div>` : ""}
          <div><dt>${t.row.year}</dt><dd><bdi dir="ltr">${p.period}</bdi></dd></div>
          <div class="wide"><dt>${c.role}</dt><dd>${p.role}</dd></div>
          <div class="wide"><dt>${c.stack}</dt><dd dir="ltr" class="stack-list">${p.stack.join(", ")}</dd></div>
          ${
            p.links?.length
              ? html`<div><dt>${t.row.live}</dt><dd>${p.links.map((l) => html`<a href="${l.url}" rel="noopener" dir="ltr">${new URL(l.url).host}</a>`)}</dd></div>`
              : ""
          }
          ${p.repoPath || p.repoUrl ? html`<div><dt>${t.row.code}</dt><dd>${sourceLine(p, site, t)}</dd></div>` : ""}
        </dl>
      </div>
    </header>
    ${parts} ${pager}
  </article>`;
}

// ------------------------------------------------------------------ cv ---
export function cvPage(ctx) {
  const { t, lang, profile, skillGroups, experience, education, certifications, projects } = ctx;
  const shown = projects.filter((p) => p.slug);
  return html`
    <section class="page-head">
      <div class="wrap">
        <p class="kicker">${t.nav.cv}</p>
        <h1 class="page-title">${profile.name}</h1>
        <p class="summary">${profile.role}</p>
        <p class="legend-line">
          ${profile.location} · <a href="mailto:${profile.email}" dir="ltr">${profile.email}</a> · <span dir="ltr">${profile.phone}</span> ·
          <a href="${profile.github}" rel="noopener" dir="ltr">${profile.github.replace("https://", "")}</a>
        </p>
        <div class="actions no-print">
          <a class="btn primary" href="/cv-ahmad-kassar-${lang}.pdf" download>${t.cv.download}</a>
        </div>
      </div>
    </section>
    ${section("cv-profile", t.cv.profile, null, html`<p class="prose lead-in">${profile.lede}</p>`)}
    ${section("cv-exp", t.cv.experience, null, timeline(experience, false, t))}
    ${section(
      "cv-projects",
      t.cv.projects,
      null,
      html`<ul class="cv-projects">
        ${shown.map(
          (p) =>
            html`<li class="rv ${toneOf(p, projects)}"><a href="${link(lang, `/projects/${p.slug}/`)}"><strong>${p.title}</strong></a><span>${p.summary}</span></li>`,
        )}
      </ul>`,
    )}
    ${section(
      "cv-skills",
      t.cv.skills,
      null,
      html`<div class="prose">${skillGroups.map((g) => html`<p><strong>${g.title}:</strong> ${g.items.map((i) => i[0]).join(", ")}</p>`)}</div>`,
    )}
    ${section(
      "cv-edu",
      t.cv.education,
      null,
      html`<ul class="prose">
        ${education.map((e) => html`<li>${e.title}, ${e.org} (${e.when})${e.note ? html`. ${e.note}` : ""}</li>`)}
        ${certifications.map((c) => html`<li>${c.title}, ${c.org}</li>`)}
      </ul>`,
    )}
    ${section("cv-lang", t.cv.languages, null, html`<p class="prose">${profile.languages.map(([l, lvl]) => `${l} (${lvl})`).join(sep(lang))}</p>`)}
  `;
}

export function simplePage({ title, paragraphs, action }) {
  return html` <section class="page-head">
      <div class="wrap">
        <h1 class="page-title">${title}</h1>
      </div>
    </section>
    <section class="section">
      <div class="wrap prose">
        ${paragraphs.map((p) => html`<p>${p}</p>`)} ${action ? html`<p><a class="btn primary" href="${action.href}">${action.label}</a></p>` : ""}
      </div>
    </section>`;
}

export function notFoundPage({ t, lang }) {
  return simplePage({
    title: t.notFound.title,
    paragraphs: [t.notFound.text],
    action: { href: link(lang, "/projects/"), label: t.notFound.link },
  });
}

export function languageChooser({ langs }) {
  return html` <section class="page-head chooser">
    <div class="wrap">
      <h1 class="page-title">Ahmad Kassar</h1>
      <ul class="lang-list">
        ${Object.entries(langs).map(
          ([code, l], i) =>
            html`<li class="${tone(i)}"><a href="/${code}/" hreflang="${code}" lang="${code}" dir="${l.dir}" data-lang="${code}">${l.name}</a></li>`,
        )}
      </ul>
    </div>
  </section>`;
}

export { raw };
