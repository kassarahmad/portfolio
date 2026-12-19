// Builds the knowledge file the portfolio assistant answers from, using the same
// content as the site (English base). Run: node scripts/assistant-knowledge.mjs
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { contentFor } from "./build.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SITE = "https://ahmad-kassar-portfolio.netlify.app";
const c = contentFor("en");

const kb = {
  profile: {
    name: c.profile.name,
    role: c.profile.role,
    availability: c.profile.availability,
    location: c.profile.location,
    email: c.profile.email,
    phone: c.profile.phone,
    github: c.profile.github,
    portfolio: `${SITE}/en/`,
    summary: c.profile.lede,
    about: c.profile.about,
    languages: c.profile.languages.map(([l, lvl]) => `${l}: ${lvl}`),
  },
  experience: c.experience.map((e) => ({ when: e.when, title: e.title, org: e.org, points: e.points })),
  education: c.education.map((e) => ({ when: e.when, title: e.title, org: e.org, note: e.note })),
  certifications: c.certifications.map((x) => `${x.title} (${x.org})`),
  skills: c.skillGroups.map((g) => ({ group: g.title, items: g.items.map(([n, , where]) => `${n} — ${where}`) })),
  projects: c.projects.map((p) => ({
    title: p.title,
    page: `${SITE}/en/projects/${p.slug}/`,
    status: p.status,
    period: p.period,
    org: p.org || undefined,
    role: p.role,
    summary: p.summary,
    stack: p.stack,
    features: p.features,
    links: [...(p.links || []).map((l) => l.url), ...(p.repoUrl ? [p.repoUrl] : [])],
    limitations: p.limitations,
    how_built: p.contribution,
  })),
};
const out = path.join(ROOT, "supabase/functions/ahmad-assistant/knowledge.json");
await writeFile(out, JSON.stringify(kb));
process.stdout.write(`${out}: ${JSON.stringify(kb).length} characters\n`);
