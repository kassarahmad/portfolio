// Projects added in December 2026. AI Locale comes from the add-ai-locale branch (October 2026).
export const ailocale = {
  slug: "ai-locale",
  title: "AI Locale",
  summary:
    "A private multi-agent AI assistant on a laptop GPU: nine agents plan, work in parallel and review each other, with real tools that ask before anything risky.",
  status: "Portfolio project",
  categories: ["ai", "backend", "full-stack"],
  period: "2026",
  role: "Concept, requirements, architecture and security rules; implementation written with an AI coding assistant and reviewed by me",
  stack: [
    "Python 3",
    "Starlette",
    "llama.cpp",
    "Qwen3-VL",
    "SQLite",
    "Server-Sent Events",
    "Playwright",
    "Tesseract OCR",
    "three.js",
    "PowerShell",
  ],
  links: [],
  featured: true,
  problem:
    "Cloud assistants are powerful but send every document, file and question to someone else's servers, and a single chat window hides how an answer was produced. I wanted the opposite: an assistant that runs on my own Windows laptop (RTX 5070 Laptop, 8 GB of VRAM), can act on files, code and the web, never acts without permission, and makes its reasoning visible as a team of specialists whose every step can be inspected.",
  users: [
    "A developer who wants help with code, documents and research without sending private data to a cloud API.",
    "Anyone evaluating multi-agent systems who wants to see what each agent is doing and why.",
  ],
  features: [
    "Nine agents: a coordinator, researcher, programmer, analyst, writer, operator, web navigator, vision specialist and a critic. They share one local model, each with its own instructions and tool set.",
    "Planning as JSON with dependencies; independent tasks run in parallel on llama.cpp's parallel slots; a shared blackboard and an ask-a-colleague tool for collaboration.",
    "A critic reviews each result with the tool evidence and sends work back with concrete feedback.",
    "Real tools: project files in authorised folders, Python and shell commands, Word, Excel, PowerPoint and PDF reading, web search, page reading and an automated Chromium browser.",
    "Vision and OCR: image analysis with a multimodal model, scanned PDFs read with Tesseract or the vision model.",
    "Local RAG over uploaded documents with file and page citations, persistent memory the user can edit, a live hardware dashboard, backups and an audit log of every tool call.",
    "A 3D office in three.js where the agents walk to meetings, pass tasks and documents and react to approvals, driven only by real engine events.",
  ],
  screenshots: [
    {
      src: "/img/ailocale-office.webp",
      w: 1009,
      h: 607,
      alt: "3D office with nine round robot agents at their desks around a meeting table, a whiteboard with notes, and a job bar showing three of four tasks completed.",
      caption:
        "The 3D office during a run of the test suite's scripted model: the events are real, the model answers are scripted.",
    },
    {
      src: "/img/ailocale-tools.webp",
      w: 1600,
      h: 1000,
      alt: "Tools page listing each agent tool with its risk level, whether it needs approval and which agents may use it, under status cards for web, browser, vision and OCR.",
      caption: "Every tool shows its risk level, its approval rule and the agents allowed to use it.",
    },
  ],
  diagram: {
    id: "al",
    width: 780,
    height: 250,
    title: "AI Locale architecture",
    nodes: [
      { id: "ui", x: 20, y: 95, w: 160, h: 56, label: "Web UI, 3D office", sub: "events, approvals" },
      { id: "orch", x: 240, y: 70, w: 200, h: 106, label: "Orchestrator", sub: "plan · parallel tasks · critic" },
      { id: "tools", x: 510, y: 15, w: 160, h: 48, label: "Tools", sub: "files, web, browser, vision" },
      { id: "llm", x: 510, y: 100, w: 160, h: 48, label: "llama-server", sub: "Qwen3-VL on the GPU", kind: "ext" },
      { id: "db", x: 510, y: 185, w: 160, h: 48, label: "SQLite", sub: "runs, memory, vectors", kind: "store" },
    ],
    edges: [
      { from: "ui", to: "orch", label: "REST + SSE", labelAt: [210, 114] },
      { from: "orch", to: "tools", sides: ["right", "left"] },
      { from: "orch", to: "llm", sides: ["right", "left"] },
      { from: "orch", to: "db", sides: ["right", "left"] },
    ],
    caption:
      "Every agent is the same local model with a different role. Tools run in the backend, never in the model, and risky ones wait for the user.",
  },
  decisions: [
    {
      title: "One model, many roles",
      body: "Eight gigabytes of VRAM fit one 8B multimodal model, not nine. Agents are therefore roles: a system prompt and an allowed tool list over the same model. llama.cpp's parallel slots let two agents generate at the same time; the context is split between slots, so each agent receives summaries of the others' work rather than full transcripts.",
    },
    {
      title: "The model asks, the backend decides",
      body: "The model can only request a tool call. The backend checks that the agent may use that tool, resolves paths inside authorised folders, blocks destructive commands, and pauses running code, shell commands, overwrites and form submissions until the user approves the exact text shown. Nothing the model writes can grant it a new permission.",
    },
    {
      title: "Web content is data, not instructions",
      body: "Pages and search results are wrapped as untrusted content before an agent sees them, and the web tools and the browser refuse local and private addresses, also after redirects, so a page can't make an agent reach the local model server or the assistant's own API.",
    },
    {
      title: "Animations only for things that happen",
      body: "The 3D office has no idle choreography of its own: agents walk, type or celebrate only when the engine emits the matching event (plan, task, tool call, consultation, review, approval). Pausing the animation never pauses the real work.",
    },
  ],
  code: {
    caption: "The approval gate in the orchestrator",
    lang: "python",
    text: `needs = tool.requires_approval(args, tctx) if callable(tool.requires_approval) else tool.requires_approval
if needs:
    preview = tool.preview(args) if tool.preview else json.dumps(args, ensure_ascii=False)
    if not await self.approvals.request(ctx, agent, name, preview, tid, self.settings.approval_timeout):
        raise ToolError("L'utente NON ha approvato questa azione. Non riprovarla; prosegui senza.")`,
  },
  testing:
    "58 automated tests run without a GPU by replacing the model with a deterministic scripted one: planning with dependencies, parallel execution, critic revisions, consultations, approvals granted and denied, cancellation and model outages; the HTTP API and its security rules; file tools with backups and forbidden paths; web parsing and SSRF protection; a real Chromium session against a local site (links, a form submission needing approval, a password field the agent must refuse); and real OCR of an image and a scanned PDF with Tesseract. The interface and the 3D office were checked in a headless browser, including a full recorded run.",
  deployment:
    "Runs on Windows 11 on the user's own machine: a PowerShell setup script checks the hardware, creates the Python environment and, after confirmation, downloads llama.cpp with CUDA, Qwen3-VL-8B with its vision projector, an embedding model and Chromium. The server listens on 127.0.0.1; remote use is meant to go through a VPN with a token, and the admin panel stays local-only.",
  limitations: [
    "An 8B local model makes more mistakes than large cloud models on long, multi-step tasks; large projects have to be split into smaller requests.",
    "Code and shell commands run with the user's permissions after approval; there is no container sandbox yet.",
    "Not yet run end to end with the real model on the target laptop; speed and answer quality are unmeasured.",
    "No email, calendar or desktop-application automation.",
  ],
  roadmap: [
    "Run and measure on the RTX 5070 laptop.",
    "A sandboxed runner for generated code.",
    "A database agent with read-only SQL by default.",
    "Speech input and output with whisper.cpp.",
  ],
  contribution:
    "Conceived and directed by Ahmad: requirements, multi-agent design, security rules and acceptance criteria, refined over several iterations. The code was written with an AI coding assistant and is covered by the tests above; it is available on request.",
  ledger: [
    ["Planning, parallel tasks, critic revisions, consultations", "built", "Orchestrator tests with a scripted model"],
    ["Approvals, authorised folders, blocked commands, SSRF", "built", "Tool and API tests"],
    ["Automated browser: open, click, form submission with approval", "built", "Playwright test against a local site"],
    ["OCR of scanned PDFs and images", "built", "Test with Tesseract"],
    ["3D office driven by engine events", "partial", "Rendered in software WebGL; frame rate on the GPU not measured"],
    ["Answers from the real model on the target laptop", "unknown", "Not yet run"],
    ["Windows setup and start scripts", "unknown", "Written, not executed"],
  ],
};

// Facts come from the author's own description
// (CV of December 2026) and, for Al Kassar Home, from the live site. Code for
// these projects is not in this repository, so the evidence ledgers say so.

export const kassarhome = {
  slug: "al-kassar-home",
  title: "Al Kassar Home",
  summary:
    "An Arabic-first online shop for a family home-goods store open since 1992 on the coast road in Akkar, Lebanon: products with prices, orders, discount codes, an admin panel and an AI chat.",
  status: "Site online",
  categories: ["full-stack", "frontend", "ai"],
  period: "2026",
  role: "Client project: requirements, structure, content and admin set-up; implementation written with an AI coding assistant under my direction",
  stack: ["Supabase", "PostgreSQL", "Netlify", "AI chat"],
  links: [{ url: "https://kassarstore.netlify.app" }],
  featured: false,
  problem:
    "The store sells household goods, serving sets, Arabic coffee pots and wedding trousseaus, supplies hotels and delivers across Lebanon and Syria, but customers could only see the products by visiting or by asking on the phone. The owner wanted a catalogue with real prices that he can manage himself, and a way to take orders from anywhere in the country.",
  users: [
    "Families and hotels in Lebanon and Syria who browse the catalogue and order for delivery.",
    "The store owner and one more administrator, who manage products, prices, discount codes and orders.",
  ],
  features: [
    "Product catalogue with real prices, managed by the store.",
    "Ordering with delivery details, and discount codes set by the administrators.",
    "An admin area restricted to two administrator accounts.",
    "An AI chat for customer questions.",
    "Arabic-first interface with the store's own Al Kassar Home brand in burgundy and gold.",
  ],
  limitations: [
    "No online payment yet; Wish Money has been requested by the owner.",
    "The custom domain kassar.store is bought but the shop still runs on its Netlify address.",
  ],
  roadmap: ["Online payment with Wish Money.", "Move the shop to the kassar.store domain."],
  contribution:
    "Client project for a family business. Ahmad gathered the requirements, defined the structure and the admin rules, prepared the content and set up hosting; the code was written with an AI coding assistant under his direction.",
  ledger: [
    ["Store name, products, services and delivery area", "live", "Live site, December 2026"],
    [
      "Catalogue, orders, discount codes, admin area and AI chat",
      "author",
      "Described by the author; code not reviewed here",
    ],
    ["Arabic-first interface", "live", "Live site metadata, December 2026"],
  ],
};

export const videofactory = {
  slug: "ai-video-factory",
  title: "AI Video Factory",
  summary:
    "A production pipeline that turns a brief, real footage and generated material into finished short videos for YouTube Shorts, TikTok and Instagram Reels: model orchestration, generation, lip-sync, subtitles, compositing and export.",
  status: "Completed",
  categories: ["ai"],
  period: "2026",
  role: "Concept, pipeline design and creative direction; implementation written with AI coding assistants under my direction",
  stack: ["ComfyUI", "Python", "FFmpeg", "NVIDIA GPU", "WSL2"],
  links: [],
  featured: false,
  org: "AHMADECODE Studio",
  problem:
    "Short vertical videos need many steps that are slow to do by hand: generating scenes, syncing a voice to a face, writing subtitles, combining real and generated footage and exporting for each platform. Paid generation services cost money per clip. The goal was one pipeline on a GPU, with open models, where a person only gives the goal, the material, feedback and final approval.",
  users: [
    "The AHMADECODE channels, including videos in Lebanese Arabic.",
    "Businesses that want short promotional videos (planned).",
  ],
  features: [
    "Orchestration of open image and video models in ComfyUI.",
    "Lip-sync of a recorded or generated voice to a face.",
    "Subtitles, compositing of real and generated footage and export in vertical formats with FFmpeg.",
    "Heavy generation runs on a GPU machine; a Windows laptop with WSL2 starts and controls the jobs.",
    "A human approval step before anything is delivered.",
  ],
  limitations: [
    "GPU time is the main limit on how many videos can be produced.",
    "Quality depends on the open models available; difficult shots still need a human retake.",
  ],
  roadmap: ["A web page where clients can order a video and follow its progress."],
  contribution:
    "Ahmad designed the pipeline, chose the models and tools, directs every video and approves the final cut; the automation code was written with AI coding assistants under his direction.",
  ledger: [
    ["Pipeline steps and tools", "author", "Described by the author; code not reviewed here"],
    ["Videos produced for the AHMADECODE channels", "author", "Described by the author"],
  ],
};

export const aisecurity = {
  slug: "ai-security-audit",
  title: "AI Security",
  summary:
    "A prototype that audits a website's HTTP and cookie configuration from evidence collected with the owner's permission, and writes a report with concrete fixes.",
  status: "In development",
  categories: ["ai", "backend"],
  period: "2026",
  role: "Sole author: scope, checks and report format",
  stack: ["Python"],
  links: [],
  featured: false,
  problem:
    "Small business sites often ship with weak security headers and cookie settings that nobody checks after launch. A full penetration test is too expensive for them, but a careful review of the configuration finds many problems early, as long as it runs only on systems the owner has authorised.",
  users: ["Owners of small business websites and the developers who maintain them."],
  features: [
    "Checks of HTTP security headers and cookie attributes from authorised evidence.",
    "A report that explains each finding and how to fix it.",
  ],
  limitations: [
    "A prototype: it reviews configuration only and doesn't test application logic.",
    "Runs only on evidence the owner has authorised, by design.",
  ],
  roadmap: ["AI-assisted triage of findings.", "Source code analysis.", "Checks mapped to the OWASP guidelines."],
  contribution: "Ahmad defines the checks, the authorisation rule and the report format.",
  ledger: [
    ["HTTP and cookie checks with report and fixes", "author", "Described by the author; code not reviewed here"],
    ["AI triage, code analysis, OWASP checks", "unknown", "Planned, not built yet"],
  ],
};

export const printing = {
  slug: "buongusto-order-printing",
  title: "Automatic order printing at Buon Gusto",
  summary:
    "The hardware and network side of the pizzeria's ordering system: when the staff accept an online order, the ticket prints by itself on a thermal printer in the kitchen, with no computer left switched on and no change to the shop's modem.",
  status: "In production",
  categories: ["cloud", "backend", "full-stack"],
  period: "2026",
  role: "Choice of hardware, network design, router and printer set-up, home test and on-site installation; router and back-office code written with an AI coding assistant under my direction",
  stack: [
    "GL.iNet GL-MT300N-V2 (OpenWrt)",
    "80 mm thermal printer (USB + LAN)",
    "Fastweb NeXXt One",
    "Supabase (Postgres)",
    "LAN",
  ],
  links: [],
  featured: true,
  problem:
    "Online orders reached the back-office, but in a small kitchen during service nobody has time to copy them by hand, and forgotten tickets mean late pizzas. The owner set clear limits: no Raspberry Pi, no mini PC or computer left on in the shop, no cloud server with a monthly bill, no changes to the Fastweb modem. The only new hardware allowed was the printer and a small router, and after installation the system had to run without anyone touching it.",
  users: [
    "Pizza makers and staff, who get a printed ticket for every accepted order.",
    "The owner, who only accepts orders from the back-office on the shop's tablet.",
  ],
  features: [
    "A GL.iNet travel router, connected to the pizzeria's Fastweb modem, collects accepted orders from the database and sends them to the thermal printer on the local network.",
    "The router checks quickly only during opening hours, so the free database plan is never exhausted.",
    "Reprint from the back-office when a ticket is lost or the paper runs out.",
    "Rules for a small staff: a loud, long alert for new orders, automatic acceptance after 5 minutes, order marked ready 5 minutes after the customer's time.",
    "When the kitchen is full, staff can propose another time; the customer accepts or declines, and without an answer the order is cancelled after 20 minutes. Every change is e-mailed to the customer.",
  ],
  decisions: [
    {
      title: "The shop asks; nothing reaches in",
      body: "The router fetches print jobs itself instead of waiting for connections from outside. No port is opened on the pizzeria's network and the Fastweb modem stays exactly as the provider set it up.",
    },
    {
      title: "No extra computer and no cloud server",
      body: "The first design sent jobs from a cloud queue to the shop through a WireGuard VPN. It worked on paper but added a server to pay for and maintain, so it was replaced by the router reading the existing database directly: the only new hardware is the printer and a pocket-sized router.",
    },
    {
      title: "Working within the free plan",
      body: "The database runs on Supabase's free plan, which has limits. Instead of polling all day, the router polls often only in opening hours, so quota is spent when orders actually arrive.",
    },
  ],
  testing:
    "Set up and tested at home first, with the same router, printer and 80 mm rolls, then installed in the pizzeria on 18 December 2026 and checked with test orders, which were deleted afterwards without touching any customer account. Printing has been in daily use since.",
  deployment:
    "Router connected by cable to the pizzeria's modem, printer on the local network next to the kitchen, back-office always open on a tablet on a stand. No computer, server or subscription added.",
  limitations: [
    "Printing depends on the shop's internet connection and power; if either drops, tickets print when they return or are reprinted from the back-office.",
    "Paper and printer maintenance remain manual.",
  ],
  roadmap: [
    "Recording accepted online orders in the shop's Labware cash register.",
    "Online payment through the shop's existing provider, under evaluation.",
  ],
  contribution:
    "Ahmad chose the hardware, designed the flow with the owner, configured the router and printer, tested everything at home and installed it in the pizzeria; the code was written with an AI coding assistant under his direction.",
  ledger: [
    ["Printing installed and in use in the pizzeria", "author", "Installed by the author on 18 December 2026"],
    ["Router, printer and modem models", "author", "Hardware chosen and set up by the author"],
    [
      "Order rules: alerts, auto-accept, auto-ready, time proposals",
      "author",
      "Described by the author; code not reviewed here",
    ],
  ],
};
