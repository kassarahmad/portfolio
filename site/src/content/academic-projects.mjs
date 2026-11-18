// MSc and BSc course projects. Facts come from the public repositories, read on
// 18 Nov 2026 (README, source, tests), or from the CV where marked "cv".

export const unibridge = {
  slug: "unibridge",
  title: "UniBridge",
  summary:
    "A multilingual assistant for international students in Italy: it answers in the language of the question from the official Italian documents (ERDIS scholarship call, University of Camerino rules, ministry circulars), cites every sentence and says when it doesn't know.",
  status: "MSc course project",
  categories: ["ai", "backend", "open-source"],
  period: "2026",
  role: "Sole author: idea, corpus, evaluation, procedure model, report",
  stack: [
    "Python 3.11",
    "FastAPI",
    "Qdrant",
    "SQLite FTS5 (BM25)",
    "sentence-transformers",
    "Streamlit",
    "Docker",
    "OpenAI API (optional)",
    "LM Studio",
    "BPMN",
    "Petri nets (WoPeD, pm4py)",
    "pytest",
  ],
  repoUrl: "https://github.com/kassarahmad/unibridge",
  links: [],
  featured: true,
  problem:
    "International students must follow rules written only in Italian: the ERDIS Marche scholarship call, the university's student guide and regulations, the ministry circular on foreign students. A wrong reading can cost a scholarship or a residence permit. Keyword search fails them: on the Arabic test questions, BM25 over the Italian documents found no relevant passage at all.",
  users: [
    "International students of the University of Camerino who ask in their own language.",
    "Scholarship, student and international office staff, who see their own internal notes and receive pre-checked e-mails instead of repeated questions.",
  ],
  features: [
    "Questions in 17 languages; answers in the language of the question with a citation for every sentence and the Italian original next to it.",
    "Hybrid search (BM25 and multilingual embeddings) plus translation of the question into Italian and rank fusion.",
    'A verifier that drops any sentence without a valid, supporting citation; out-of-scope questions get "I don\'t know".',
    "When the documents aren't enough, a formal Italian e-mail drafted for the right office, never sent automatically.",
    "A scholarship guide driven by a BPMN model of the call: fixed eligibility rules (credits, ISEE, ISPE, deadlines), each with its article, a personal checklist and an .ics calendar. No LLM involved.",
    "Roles (visitor, student, office staff) applied inside retrieval, so restricted notes never reach the wrong user.",
  ],
  diagram: {
    id: "ub",
    width: 780,
    height: 300,
    title: "UniBridge architecture: demo, API, search pipeline, stores and optional model",
    nodes: [
      { id: "ui", x: 20, y: 30, w: 170, h: 56, label: "Streamlit demo", sub: "17 languages" },
      { id: "api", x: 300, y: 30, w: 170, h: 56, label: "FastAPI /v1", sub: "answer · handoff · procedure" },
      { id: "search", x: 300, y: 130, w: 170, h: 56, label: "Hybrid search", sub: "BM25 + embeddings, RRF" },
      { id: "bpmn", x: 20, y: 130, w: 170, h: 56, label: "Scholarship guide", sub: "BPMN → Petri net" },
      { id: "qdrant", x: 300, y: 230, w: 170, h: 52, label: "Qdrant", sub: "vectors + roles", kind: "store" },
      { id: "sqlite", x: 580, y: 230, w: 170, h: 52, label: "SQLite", sub: "passages, FTS5", kind: "store" },
      { id: "llm", x: 580, y: 30, w: 170, h: 56, label: "LLM + verifier", sub: "OpenAI or local", kind: "ext" },
    ],
    edges: [
      { from: "ui", to: "api", sides: ["right", "left"] },
      { from: "api", to: "search", sides: ["bottom", "top"] },
      { from: "api", to: "bpmn", sides: ["left", "right"] },
      { from: "api", to: "llm", sides: ["right", "left"], label: "passages", labelAt: [525, 50] },
      { from: "search", to: "qdrant", sides: ["bottom", "top"] },
      { from: "search", to: "sqlite", sides: ["right", "top"] },
    ],
    caption:
      "Everything runs on one machine with Docker for Qdrant. Without a model the answers are extractive: Italian sentences copied from the documents.",
  },
  decisions: [
    {
      title: "Translate the question, not the documents",
      body: "The corpus stays in Italian, so every citation points to the official text. The question is translated into Italian and both rankings are fused: nDCG@10 went from 0.41 to 0.51 on the 102 frozen test questions (p = 0.0012), and from 0.36 to 0.48 on 616 questions in 14 more languages.",
    },
    {
      title: "Every sentence must earn its citation",
      body: "A verifier removes sentences whose citation is missing or doesn't support them. Citation precision rose from 0.41 (extractive) to 0.78 with the model, and every out-of-scope question in the test set got \"I don't know\".",
    },
    {
      title: "The scholarship procedure is a verified model, not a prompt",
      body: "The ERDIS call is modelled in BPMN and checked as a sound workflow net (own state-space check plus pm4py WOFLAN). Eligibility comes from fixed rules with their article numbers, so the guide never improvises; 15 of 15 test scenarios are correct.",
    },
  ],
  testing:
    "126 `pytest` tests pass. Retrieval and answers are measured on test sets frozen before tuning: 102 questions (42 Italian from official FAQ pages, 30 English, 30 Arabic) and 616 more in 14 languages. Question language is detected correctly in 99.8% of cases.",
  deployment:
    "Runs locally: Qdrant in Docker, the API with uvicorn and the Streamlit demo. With gpt-4o-mini a verified answer costs about 0.0003 USD; the whole evaluation cost 0.40 USD.",
  limitations: [
    "A course prototype, not used by real students yet.",
    "The corpus covers Camerino and ERDIS Marche; other universities need their own documents.",
    "Six restricted notes are synthetic and labelled as such.",
  ],
  roadmap: [
    "Answer generation with a local model (GLM-4.7-Flash in LM Studio) on a GPU, so no question leaves the machine.",
    "Sharing a live demo with a small group of students and measuring real questions.",
  ],
  contribution:
    "Individual project for Complex Systems Design (Prof. Flavio Corradini). Ahmad chose the problem, collected the corpus, wrote the test sets, modelled the procedure and wrote the report; implementation was AI-assisted and is covered by the tests above.",
  ledger: [
    [
      "17 languages, citations, verifier, handoff e-mail, scholarship guide, roles",
      "source",
      "Repository README and src/, 18 Nov 2026",
    ],
    ["Retrieval, citation and language figures", "source", "eval/ results in the repository"],
    ["126 tests pass", "source", "README, pytest run recorded by the author"],
    ["Local model in LM Studio", "unknown", "In progress, not in the repository yet"],
  ],
};

export const p14 = {
  slug: "p14-knowledge-search",
  title: "P14 · Intelligent Search Across Organizational Knowledge",
  summary:
    "A local search service over an organisation's documents that finds passages by meaning and by keyword, shows each user only what they may see, and cites document, version, section and page for every result. UniBridge is built on it.",
  status: "MSc course project",
  categories: ["ai", "backend", "open-source"],
  period: "2026",
  role: "Sole author: design, evaluation and report",
  stack: [
    "Python",
    "FastAPI",
    "Qdrant",
    "SQLite FTS5 (BM25)",
    "sentence-transformers",
    "Streamlit",
    "Docker",
    "pytest",
  ],
  repoUrl: "https://github.com/kassarahmad/csd-p14-knowledge-search",
  links: [],
  featured: false,
  problem:
    "People search with everyday words, official documents use legal language, so keyword search misses the answer. The course's AI Puzzle framework describes 26 connectable AI projects; P14 is the hub that indexes documents for some of them and answers searches for others.",
  users: [
    "Staff of a fictional public body, Ente Demo: 32 real Italian official acts plus 25 synthetic internal documents, labelled as synthetic.",
    "Other AI Puzzle components (two implemented as working mock consumers) that call the search API.",
  ],
  features: [
    "Hybrid search: BM25 and multilingual embeddings fused with reciprocal rank fusion.",
    "Permission filter inside both retrievers, not after them.",
    "Exact source for every passage: document, version, section, page and character offsets.",
    '"insufficient_evidence" instead of a guess when the evidence is weak.',
    "Safe parsing of PDF, DOCX, HTML and TXT (size limits, macros, XXE, zip bombs, encrypted PDFs).",
  ],
  decisions: [
    {
      title: "Measure before tuning",
      body: "The test set was frozen before any tuning. Hybrid search reached nDCG@10 0.60 against 0.45 for keyword search (p = 0.0001); on paraphrased questions 0.47 against 0.16.",
    },
    {
      title: "Report the miss",
      body: "The project's own target, correct source in the top 3 for at least 80% of questions, was not met (76.7%). The report analyses why instead of moving the target.",
    },
  ],
  testing:
    "Zero permission leaks in 18,576 access checks; median response time about 47 ms on a laptop. Unit and API tests run with `pytest`.",
  deployment: "One FastAPI service, one Qdrant container and one SQLite file, all local; no paid services.",
  limitations: [
    "Not measured with real users or human ratings of source quality.",
    "No cross-encoder reranker and no identity provider yet.",
  ],
  roadmap: ["Reused as the search engine of UniBridge."],
  contribution: "Individual project for Complex Systems Design (Prof. Flavio Corradini); implementation AI-assisted.",
  ledger: [
    ["Hybrid search, permission filter, citations, safe parsing", "source", "Repository README and src/"],
    ["nDCG, leak checks and latency figures", "source", "Report and eval/ in the repository"],
  ],
};

export const abm = {
  slug: "agent-based-models",
  title: "Agent-based models in Mesa",
  summary:
    "Two group projects for Agent-Based Adaptive Modelling: a tumour–immune system microenvironment, and a university lab fire where detectors, a dispatcher, responders and occupants act on what they see and on radio messages that can be late or lost.",
  status: "MSc course projects",
  categories: ["ai", "open-source"],
  period: "2026",
  role: "Group member (three students)",
  stack: ["Python", "Mesa 3.5", "NumPy", "SciPy (Wilcoxon test)", "JavaScript browser simulator"],
  repoUrl: "https://github.com/kassarahmad/lab-incident-abm",
  links: [],
  featured: false,
  problem:
    "Who should coordinate a lab emergency, and what happens when messages get lost or the alarm is late? The second assignment answers this with a model and paired experiments; the first one models how immune cells and a tumour interact in their microenvironment.",
  users: ["Course examiners and students studying multi-agent coordination."],
  features: [
    "Lab fire: a 40 × 20 floor with four labs, fire and smoke fields, BFS path planning and exits.",
    "Detectors that miss 10% of readings, a dispatcher, responders with limited extinguishers and occupants who herd and queue at doors.",
    "Radio messages with delay and loss, and each responder's own belief map.",
    "A live browser simulator on localhost where all rules run in Python.",
    "Tumour–immune model: an ABM of the tumour microenvironment with a browser simulation, presented in class in English.",
  ],
  decisions: [
    {
      title: "Paired experiments, not single runs",
      body: "Each condition runs 30 times on the same seeds, so every condition faces the same fires and people, and differences are tested with the Wilcoxon signed-rank test, Holm-corrected. With one fire a dispatcher cut burned cells from 67.4 to 8.4 (p < 0.001).",
    },
    {
      title: "Keep the model simple enough to explain",
      body: "The group dropped a learning component and a negotiation protocol and compared only no communication against a central dispatcher, so every result can be traced to a rule.",
    },
  ],
  testing: "15 unit tests for the lab model (`python -m unittest`).",
  deployment: "Runs locally: `run_gui.py` serves the simulator on localhost; experiments write CSV tables and plots.",
  limitations: ["A teaching model with invented parameters, not a validated safety tool."],
  roadmap: ["Add the tumour–immune repository link once it is public."],
  contribution:
    "Group work with Naol Berhanu and Alessandro Ciccotti; the lab repository is on Ahmad's GitHub account.",
  ledger: [
    ["Lab fire model, experiments and results", "source", "lab-incident-abm README, code and results/"],
    ["Tumour–immune model", "cv", "Repository not public"],
  ],
};

export const filiera = {
  slug: "filiera-agricola",
  title: "Filiera Agricola",
  summary:
    "The backend of a platform for a local agricultural supply chain: producers, processors, curators and distributors publish products, certificates, bundles and events, and buyers order them through a REST API documented with Swagger.",
  status: "BSc course project",
  categories: ["backend", "open-source"],
  period: "2026",
  role: "Co-author (two students): UML model, exception and security handling, backend",
  stack: [
    "Java 17",
    "Spring Boot",
    "Spring Data JPA",
    "Spring Security, JWT",
    "H2",
    "Swagger / OpenAPI",
    "Gradle",
    "Postman",
  ],
  repoUrl: "https://github.com/BasilElsaid/filiera-agricola",
  links: [],
  featured: false,
  problem:
    "Local farm products lose value when buyers can't see where they come from. The Software Engineering course asked for a platform that traces production, processing and sale, and helps organise local events such as fairs and farm visits.",
  users: [
    "Seven roles: buyer, producer, processor, curator, event organiser, typical-products distributor and platform manager.",
  ],
  features: [
    "52 REST endpoints across 14 controllers: companies, products, processing, certificates, bundles, marketplace listings, orders, events and tickets.",
    "Sign-in with JWT and role-based access.",
    "Certificates issued with different rules for producers, processors and curators.",
    "Swagger UI and an H2 console on localhost, plus a ready Postman collection.",
  ],
  decisions: [
    {
      title: "Design patterns where the domain varies",
      body: "Builder for the different user types, Strategy with a Factory for certificate rules per certifier type, Repository for persistence and DTOs with mappers at the API boundary, in a controller, service and repository layering.",
    },
    {
      title: "Model first",
      body: "Use cases and the domain class diagram were drawn in Visual Paradigm before coding and kept in the repository.",
    },
  ],
  testing: "Tested by hand through Swagger UI and the Postman collection; one automated test.",
  deployment: "Runs locally with Gradle on port 8080 and an in-memory H2 database.",
  limitations: ["Few automated tests.", "In-memory database: data is lost on restart."],
  roadmap: ["Integration tests per controller and a PostgreSQL profile."],
  contribution:
    "Two-person project with Basil Elsaid, hosted on his account; Ahmad's commits cover the UML model and the API exception and security handlers.",
  ledger: [
    ["Endpoints, roles, patterns and stack", "source", "Repository code and README, 18 Nov 2026"],
    ["Ahmad's share", "source", "Commit history"],
  ],
};
