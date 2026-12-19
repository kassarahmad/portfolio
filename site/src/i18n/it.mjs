// Traduzione italiana. Stessa struttura dei contenuti inglesi in src/content;
// la build si ferma se manca una frase. Nomi di tecnologie e codice restano invariati.

const L = null; // posizione del livello di verifica nelle tuple: resta quello inglese

export default {
  profile: {
    role: "Software engineer: sviluppo full-stack, integrazione AI, Linux e infrastruttura cloud",
    availability: "Disponibile per ruoli junior in Italia o da remoto",
    location: "Ancona, Italia",
    lede:
      "Costruisco software che le aziende usano ogni giorno: in Hyperlean un assistente RAG che risponde agli ingegneri partendo dalla loro documentazione tecnica, " +
      "per una pizzeria di Ancona una piattaforma di ordini con regole nel database e assistente AI, e servizi che metto in produzione io stesso con Docker su Linux e AWS. " +
      "Laurea in Informatica all'Università di Camerino; ora iscritto alla magistrale.",
    about: [
      "Mi piace la parte del software che inizia dopo che la demo funziona: rendere affidabili le risposte, tenere i costi prevedibili, decidere cosa succede quando un servizio esterno cade, e poter rifare il deploy domani. In Hyperlean questo ha voluto dire ripulire la documentazione PDF ed Excel prima che arrivasse al modello, mettere limiti per utente su un'API a pagamento e insegnare all'assistente a dire quando non sa. Per un ristorante ha voluto dire far rispettare prezzi e stati degli ordini nel database, così un browser manomesso non può cambiarli.",
      "Ho lavorato soprattutto per piccole e medie imprese: un'azienda di software industriale, un ristorante che riceve ordini ogni sera, un'agenzia che risponde alle famiglie in tre lingue, un marchio che vende strumenti AI. Cerco un ruolo junior in sviluppo full-stack, backend, AI o platform engineering, dove continuare a imparare da chi gestisce sistemi più grandi dei miei.",
    ],
    languages: [
      ["Arabo", "madrelingua"],
      ["Italiano", "C2, padronanza"],
      ["Inglese", "B2, professionale"],
      ["Francese", "B1, livello di lavoro"],
    ],
  },
  skillGroups: [
    {
      title: "Linguaggi",
      items: [
        ["Python", L, "Backend RAG di Hyperlean (FastAPI); UniBridge, P14, modelli ad agenti"],
        ["TypeScript / JavaScript", L, "Edge function e web app di Buon Gusto e Prontix"],
        ["SQL e PL/pgSQL", L, "Buon Gusto: 25 funzioni nel database, vincoli e policy di accesso"],
        ["VB.NET", L, "Integrazione nel client desktop di Hyperlean"],
        ["Java", L, "Filiera Agricola: backend REST in Spring Boot"],
        ["C++", L, "Corso online"],
      ],
    },
    {
      title: "AI e dati",
      items: [
        ["Retrieval-augmented generation", L, "Assistente Hyperlean; risposte di Buon Gusto; citazioni di UniBridge"],
        ["OpenAI API, embedding", L, "Hyperlean, Buon Gusto, Prontix; modello di riserva"],
        ["Database vettoriale Qdrant", L, "Hyperlean; ricerca ibrida di UniBridge e P14"],
        ["Valutazione della ricerca (nDCG, test set congelati)", L, "UniBridge, P14"],
        ["Ingestion di documenti (PDF, Excel)", L, "Pipeline di estrazione e normalizzazione di Hyperlean"],
        ["Controllo di costi e abusi", L, "Quote su Redis in Hyperlean; limiti su Postgres in Buon Gusto"],
        ["Modellazione ad agenti (Mesa)", L, "Modelli dell'incendio in laboratorio e tumore–sistema immunitario"],
        ["LLM locali e tool calling multi-agente", L, "AI Locale: llama.cpp, nove agenti, approvazioni"],
      ],
    },
    {
      title: "Backend",
      items: [
        ["FastAPI", L, "API RAG di Hyperlean con ruoli e health check; UniBridge"],
        ["Spring Boot, JPA", L, "Filiera Agricola"],
        ["PostgreSQL", L, "Buon Gusto (Postgres 17)"],
        ["Supabase: Auth, RLS, Edge Functions", L, "Buon Gusto, Prontix"],
        ["API REST e OpenAPI", L, "Hyperlean (Swagger UI); Filiera Agricola, UniBridge"],
        ["Redis", L, "Rate limit e quote di token per utente in Hyperlean"],
        ["Tempo reale: Web Push", L, "Notifiche di Buon Gusto"],
        ["Modelli di processo: BPMN, Reti di Petri", L, "Procedura della borsa di studio in UniBridge"],
      ],
    },
    {
      title: "Linux, cloud e delivery",
      items: [
        ["AWS EC2, security group", L, "Backend e Qdrant di Hyperlean"],
        ["Docker e Docker Compose", L, "Qdrant in Hyperlean; UniBridge e P14"],
        ["Hardening Linux (UFW, SSH, aggiornamenti)", L, "Host EC2 di Hyperlean"],
        ["Netlify", L, "Buon Gusto (dominio proprio), Prontix, Stepvia, questo sito"],
      ],
    },
    {
      title: "Hardware, reti e IT sul posto",
      items: [
        [
          "Stampanti termiche e stampa automatica delle comande",
          null,
          "Buon Gusto: stampante di rete installata in pizzeria",
        ],
        [
          "Router e OpenWrt (GL.iNet), LAN e Wi-Fi",
          null,
          "Router della stampa di Buon Gusto; home lab con router TIM, Technicolor e WindTre",
        ],
        ["Server virtuali: AWS EC2 e VPS", null, "Backend di Hyperlean su EC2; VPS in programma per AI Video Factory"],
        ["VPN (WireGuard)", null, "Progettata per il collegamento remoto della stampante; accesso remoto ad AI Locale"],
        [
          "Server fisici e manutenzione",
          null,
          "Home lab in costruzione: archiviazione sul router, backup e un server dedicato",
        ],
        ["Registratori di cassa (Labware)", null, "Tecnico della cassa della pizzeria"],
      ],
    },
  ],
  experience: [
    {
      when: "2026 – oggi",
      title: "Sviluppatore software, progetti per clienti",
      org: "Pizzeria Buon Gusto, Prontix, Stepvia International Education",
      points: [
        "Ho progettato e realizzato la piattaforma di ordini e il gestionale della Pizzeria Buon Gusto: Supabase Postgres con 14 tabelle, row-level security su ogni tabella, prezzi calcolati sul server, una macchina a stati degli ordini imposta dal database, magazzino, fasce orarie e zone di consegna.",
        "Ho aggiunto un assistente OpenAI che risponde solo da menu, magazzino e ordini in tempo reale, con modello di riserva e limiti contro gli abusi; notifiche push ed email a ogni cambio di stato; chat live che passa il cliente allo staff.",
        "Ho realizzato il sito e l'area clienti di Prontix (accesso con Google ed email, caricamento documenti, domande a credito sui documenti del cliente) e il sito di Stepvia in inglese, francese e arabo.",
        "Ho installato la stampa automatica delle comande in pizzeria: una stampante termica sulla rete locale e un router GL.iNet sul modem Fastweb del locale che stampa gli ordini accettati senza computer accesi; provata prima a casa, in uso ogni giorno da dicembre 2026.",
      ],
    },
    {
      when: "ott 2025 – mar 2026",
      title: "Sviluppatore di chatbot AI e software",
      org: "Hyperlean S.r.l.",
      points: [
        "Ho progettato e sviluppato un assistente virtuale RAG per un applicativo industriale di stima dei costi e preventivazione: backend FastAPI, database vettoriale Qdrant e modelli OpenAI, integrato nel client desktop VB.NET esistente.",
        "Ho costruito la pipeline di ingestion per documentazione PDF, Excel e testuale (estrazione, normalizzazione, chunking, embedding), correggendo l'estrazione rumorosa di PDF e fogli di calcolo che peggiorava il retrieval.",
        "Ho messo in produzione su AWS EC2 con Docker e sicurezza a più livelli (security group, API key, UFW); ho aggiunto rate limit per utente e quote giornaliere di token su Redis, modello di riserva, limiti sulle risposte e un endpoint di health check.",
        "Ho aggiunto un glossario tecnico multilingua applicato dopo la generazione, basi di conoscenza separate per produzione e sviluppo, e ho valutato l'assistente con prove conversazionali guidate. Il progetto è diventato la mia tesi di laurea.",
      ],
    },
    {
      when: "set 2024 – feb 2025",
      title: "Sviluppatore software",
      org: "Food & More di Mahfouz Oussama S.A.S.",
      points: [
        "Ho lavorato a un'applicazione per la gestione degli ordini: analisi dei requisiti, funzionalità principali, test funzionali e debugging.",
        "Ho realizzato interfacce web in HTML, CSS e JavaScript, integrato un database relazionale e gestito il codice con Git.",
      ],
    },
  ],
  education: [
    {
      when: "lug 2026 – oggi",
      title: "Laurea magistrale in Computer Science (LM-18)",
      org: "Università di Camerino",
      note: "Curriculum Artificial Intelligence. Progetti dei corsi: UniBridge, P14, modelli ad agenti in Mesa.",
    },
    {
      when: "2023 – 2026",
      title: "Laurea triennale in Informatica (L-31)",
      org: "Università di Camerino",
      note: "Tesi: «Progettazione e valutazione sperimentale di un assistente virtuale RAG per il supporto a uno strumento di preventivazione in ambito industriale». Relatore Prof. Lorenzo Rossi.",
    },
  ],
  certifications: [
    { title: "Java Programming and Software Engineering Fundamentals", org: "Duke University su Coursera" },
    { title: "Beginning C++ Programming – From Beginner to Beyond", org: "Corso online" },
  ],
  projects: {
    "hyperlean-rag-assistant": {
      title: "Assistente RAG per la stima dei costi industriali",
      summary:
        "Un assistente virtuale sviluppato in Hyperlean che risponde alle domande su un applicativo industriale di stima dei costi e preventivazione usando solo la sua documentazione, in produzione su AWS con controllo di costi e abusi. È anche la mia tesi di laurea.",
      status: "Consegnato in Hyperlean",
      role: "Sviluppatore: backend RAG, pipeline di ingestion, integrazione desktop, deploy su AWS, valutazione",
      org: "Hyperlean S.r.l.",
      problem:
        "Gli ingegneri che stimano i costi di produzione lavorano dentro un applicativo desktop tecnico, pieno di parametri, regole di validità e passi di configurazione. La conoscenza che serve esiste, ma è sparsa tra manuali PDF, tabelle Excel di parametri e note operative, quindi ogni dubbio significa interrompere il lavoro per cercare. Un chatbot generico risponderebbe con sicurezza ma senza alcun legame con la documentazione aziendale, e nella stima dei costi un parametro inventato può cambiare un preventivo. L'obiettivo era un assistente dentro l'applicativo che risponda dalla documentazione e dica chiaramente quando la risposta non c'è.",
      users: [
        "Gli utenti dell'applicativo di stima dei costi e preventivazione che hanno bisogno di procedure, definizioni e passi di configurazione mentre lavorano.",
        "Gli amministratori che curano la base di conoscenza e il glossario tecnico.",
      ],
      features: [
        "Domande poste dall'interno dell'applicativo desktop VB.NET esistente, con gli ultimi scambi conservati come contesto della conversazione.",
        "Risposte basate sui passaggi recuperati dalla documentazione (Retrieval-Augmented Generation), con passi numerati per le procedure.",
        "Una risposta esplicita «non è nella documentazione» per le domande fuori dalla base di conoscenza, invece di un'ipotesi.",
        "Ingestion di documenti PDF, Excel e testuali con un'unica pipeline: estrazione, pulizia, chunking, embedding, salvataggio in Qdrant.",
        "Risposte nella lingua della domanda; un glossario tecnico controllato mantiene coerenti i termini di dominio tra le lingue.",
        "Ruoli separati per domande e amministrazione, basi di conoscenza separate per produzione e sviluppo, e un endpoint che verifica tutte le dipendenze.",
      ],
      diagram: {
        title: "Architettura dell'assistente RAG",
        caption:
          "Il client desktop parla solo con il backend. Chiavi, retrieval, prompt e limiti stanno tutti sul server, quindi l'assistente può cambiare senza distribuire un nuovo client.",
      },
      decisions: [
        {
          title: "Il client non tocca mai il modello né il database",
          body: "I primi prototipi chiamavano l'API del modello direttamente dal client desktop. Il progetto finale ha spostato tutto dietro FastAPI: il client invia una domanda con una API key e riceve una risposta. Le chiavi di OpenAI e Qdrant restano sul server, e le modifiche a chunking, prompt o retrieval arrivano a tutti gli utenti senza un nuovo rilascio del client.",
        },
        {
          title: "Prima la qualità dei dati",
          body: "L'estrazione grezza dei PDF produceva parole spezzate, intestazioni ripetute e spaziature casuali; quella degli Excel produceva righe di celle vuote `| | |`. Entrambe sporcavano gli embedding. Un estrattore PDF pagina per pagina con normalizzazione e un estrattore Excel che riscrive le righe come frasi `campo: valore` hanno reso il retrieval nettamente più pertinente. La lezione principale della tesi è che la qualità delle risposte si decide in fase di ingestion, prima ancora del modello.",
        },
        {
          title: "Dire «non lo so» è una funzionalità",
          body: "Il prompt di sistema consente risposte solo dal contesto recuperato e chiede al modello di dichiarare quando la documentazione non copre la domanda. Nella valutazione, una domanda sul prezzo della licenza, che la documentazione non contiene, ha ricevuto una dichiarazione esplicita del limite invece di un numero plausibile.",
        },
        {
          title: "Costi controllati nel backend, non con la speranza",
          body: "Un modello economico gestisce le domande ordinarie, con uno più forte come riserva. L'output ha un tetto (da 300 a 600 token, in base a un livello di verbosità). Redis applica 20 domande per utente ogni due ore e una quota giornaliera di token per utente; l'ingestion degli amministratori non è soggetta a questi limiti. Budget e modelli consentiti presso il fornitore sono una protezione aggiuntiva, non l'unico controllo.",
        },
        {
          title: "Terminologia corretta dopo la generazione, non con il prompt",
          body: "Le prove multilingua mostravano la lingua giusta ma termini tecnici instabili, metà in inglese e metà tradotti. Invece di forzare il prompt, una collection separata in Qdrant contiene le coppie di termini approvate per lingua e cliente; dopo la generazione, i termini trovati vengono sostituiti in modo deterministico. Gli ID dei record derivano da cliente, lingua e termine, quindi ricaricare un CSV aggiorna le voci invece di duplicarle.",
        },
        {
          title: "Difesa a livelli su AWS",
          body: "Qdrant gira self-hosted in Docker su EC2, dopo un prototipo su Qdrant Cloud. L'accesso è limitato tre volte: il security group (SSH da un solo indirizzo, Qdrant solo da indirizzi autorizzati), una API key obbligatoria su Qdrant e un firewall UFW che nega tutto per impostazione predefinita sull'host, con aggiornamenti regolari e snapshot del volume per il ripristino.",
        },
      ],
      code: { caption: "Rate limit per utente con Redis (logica dalla tesi, Python)" },
      testing:
        "Valutato con conversazioni guidate sugli usi reali dell'applicativo: una procedura passo per passo, una definizione di dominio, la configurazione di una strategia di analisi, una sintesi in tre punti, una domanda fuori ambito e domande in inglese e francese. Ogni risposta è stata giudicata per pertinenza, chiarezza, operatività, completezza, comportamento in assenza di informazioni e coerenza linguistica. La domanda fuori ambito è stata gestita senza inventare; le prove di lingua hanno fatto emergere il problema di terminologia che ha portato al glossario. La tesi dichiara esplicitamente che si tratta di una valutazione qualitativa su un insieme mirato di casi, non di una misura su larga scala.",
      deployment:
        "Backend FastAPI e Qdrant self-hosted in Docker su AWS EC2; Redis per i contatori; configurazione e segreti da variabili d'ambiente; collection separate per produzione e sviluppo, così i nuovi documenti si provano senza toccare gli utenti; `/health` verifica API, OpenAI, Qdrant e la collection configurata. La crescita dello spazio è stimata dal numero di vettori salvati (1.536 dimensioni × 4 byte × un fattore di overhead) e riportata dopo ogni test di ingestion.",
      limitations: [
        "La qualità della risposta dipende dal retrieval: se il passaggio giusto non viene recuperato, nemmeno un modello forte può rimediare.",
        "Dimensione dei chunk, overlap e regole di pulizia vanno tarati per ogni tipo di documento.",
        "La valutazione è qualitativa e limitata a casi rappresentativi; non ci sono ancora metriche automatiche di qualità.",
        "Codice sorgente e schermate appartengono all'azienda e non sono mostrati qui.",
      ],
      roadmap: [
        "Metriche automatiche di qualità e un insieme fisso di domande di regressione.",
        "Cache per domande ed embedding frequenti; collection per più clienti.",
        "Una beta con un gruppo più ampio di utenti per raccogliere domande reali e ambigue.",
        "Retrieval limitato ai documenti nella lingua della domanda.",
      ],
      contribution:
        "Realizzato durante il mio lavoro in Hyperlean S.r.l. (ottobre 2025 – marzo 2026) e presentato come tesi di laurea triennale in Informatica all'Università di Camerino: «Progettazione e valutazione sperimentale di un assistente virtuale RAG per il supporto a uno strumento di preventivazione in ambito industriale» (relatore Prof. Lorenzo Rossi, correlatrice Prof.ssa Irene Cappelli). L'applicativo supportato non viene nominato, come nella tesi.",
      ledger: [
        ["Architettura: client VB.NET, FastAPI, Qdrant su EC2, OpenAI", L, "Tesi, capitolo 4"],
        ["Correzioni all'estrazione di PDF ed Excel e loro effetto sul retrieval", L, "Tesi 4.2, figure da 4.2 a 4.4"],
        ["Rate limit su Redis, quota giornaliera di token, limiti sull'output, modello di riserva", L, "Tesi 4.7"],
        ["Glossario come post-processing deterministico con ID idempotenti", L, "Tesi 5.2.7"],
        ["Domanda fuori ambito gestita senza inventare", L, "Tesi, esperimento 5"],
        ["Realizzato in Hyperlean S.r.l.", L, "CV; dichiarato da Ahmad"],
        ["Codice sorgente", L, "Proprietà dell'azienda, non disponibile"],
      ],
    },
    "buongusto-aspio": {
      title: "Pizzeria Buon Gusto",
      summary:
        "Ordini online, gestionale per lo staff e un assistente AI per una pizzeria con forno a legna ad Aspio, Ancona, online sul proprio dominio.",
      status: "In produzione",
      role: "Sviluppatore: database, edge function, web app, deploy",
      problem:
        "La pizzeria riceveva gli ordini al telefono e su WhatsApp in una fascia serale breve e affollata. Volevano che i clienti potessero ordinare dal telefono per ritiro, al tavolo o con consegna, vedere se l'ordine era stato accettato e avere risposte sul menu senza chiamare, mentre lo staff aveva un'area separata per gestire ordini, menu, magazzino e consegne.",
      users: [
        "Clienti della zona di Ancona che ordinano per il ritiro, al tavolo o con consegna.",
        "Lo staff della pizzeria, che accetta o rifiuta gli ordini, assegna i rider e gestisce il magazzino da un'area che i clienti non vedono mai.",
      ],
      features: [
        "Registrazione con codice via email o Google; profilo, indirizzo salvato e cancellazione dell'account gestiti dal cliente.",
        "Ordini per ritiro, tavolo o consegna in fasce da 15 minuti, con zone di consegna per CAP, ordine minimo, costo di consegna e capienza per fascia.",
        "Un flusso di stati che il cliente segue in tempo reale: ricevuto, accettato, pronto, in consegna, completato, oppure rifiutato con il motivo.",
        "Notifiche push ed email con il marchio della pizzeria a ogni cambio di stato; avvisi push allo staff per nuovi ordini e richieste di assistenza.",
        "Prodotti segnati come finiti automaticamente quando un ingrediente si esaurisce, o disattivati per un solo giorno.",
        "Un assistente che risponde su menu, allergeni, consegne e sugli ultimi ordini del cliente, con un pulsante per parlare con una persona.",
      ],
      diagram: {
        title: "Architettura di Buon Gusto: app nel browser, servizi Supabase, fornitori esterni",
        caption:
          "Clienti e staff usano la stessa web app; ogni scrittura passa da una funzione del database, e i cambi di stato degli ordini generano notifiche tramite un webhook del database.",
      },
      decisions: [
        {
          title: "Le regole di business stanno nel database, non nel browser",
          body: "I clienti non hanno diritti di inserimento o modifica sugli ordini. Chiamano `place_order`, una funzione `SECURITY DEFINER` con `search_path` fissato, che ignora qualsiasi prezzo inviato dal browser e ricalcola ogni riga da menu e aggiunte, poi verifica orari di apertura, zona di consegna per CAP, preavviso, capienza della fascia, ordine minimo e disponibilità degli ingredienti. Un browser manomesso non può cambiare un prezzo né ordinare qualcosa di esaurito.",
        },
        {
          title: "Lo stato dell'ordine è una macchina a stati con lock sulla riga",
          body: "`set_order_status` verifica `is_staff()`, blocca la riga dell'ordine con `SELECT … FOR UPDATE` e consente solo le transizioni elencate nella funzione (per esempio, solo gli ordini a domicilio possono andare in consegna). Se due persone dello staff agiscono sullo stesso ordine nello stesso momento, la seconda riceve un messaggio chiaro per ricaricare invece di sovrascrivere la prima.",
        },
        {
          title: "I vincoli come ultima linea di difesa",
          body: "Tipo di ordine, metodo di pagamento e stato sono vincoli CHECK, i prezzi sono interi limitati espressi in centesimi, il magazzino non può andare sotto zero e le impostazioni di consegna hanno intervalli ammessi. Anche un bug in una funzione non può salvare un ordine impossibile.",
        },
        {
          title: "Row-level security su ogni tabella",
          body: "Tutte le 14 tabelle hanno RLS. Menu, zone e impostazioni sono leggibili da tutti; i clienti vedono solo i propri ordini e il proprio profilo (`customer_id = auth.uid()`); magazzino e movimenti sono solo per lo staff. L'appartenenza allo staff è una tabella separata, non un campo che un utente potrebbe modificare sul proprio profilo.",
        },
        {
          title: "Un assistente che può ripetere solo ciò che dice il database",
          body: "La funzione `assistente` ricostruisce il contesto dalle tabelle in tempo reale (con cache di 60 secondi): prodotti visibili con prezzi e allergeni, prodotti finiti oggi, aggiunte e zone di consegna attive, più gli ultimi tre ordini del cliente autenticato. Il prompt vieta di inventare prezzi o orari e invita sempre chi ha allergie a telefonare. Passa a un secondo modello se il primo fallisce e si ferma subito in caso di errori di autenticazione o di quota.",
        },
        {
          title: "Pagare l'AI senza subire abusi",
          body: "Ogni richiesta è limitata per chiamante (25 all'ora, identificato da un hash con sale dell'IP, così gli indirizzi non vengono salvati) e a livello globale (500 al giorno), con una tabella di contatori in Postgres così i limiti valgono tra istanze diverse della funzione. Le richieste arrivano solo dalle origini del sito, e la cronologia della conversazione è ridotta agli ultimi 8 messaggi con limiti di lunghezza.",
        },
      ],
      code: { caption: "Transizioni di stato consentite, da set_order_status in produzione (estratto)" },
      testing:
        "Il progetto non ha ancora una suite di test automatici. Per questa revisione ho controllato in sola lettura schema, policy RLS e definizioni delle funzioni in produzione, ed eseguito il security advisor di Supabase. Aggiungere test è la prima voce della roadmap qui sotto.",
      deployment:
        "La web app è un unico `index.html` caricato su Netlify, servito su buongustoaspio.it con una regola di redirect e tre regole di header. Le modifiche al database sono migrazioni Supabase (21 finora); le edge function sono pubblicate su Supabase con i segreti come variabili d'ambiente.",
      review: {
        public: [
          "La cronologia delle migrazioni contiene migrazioni iniziali ripetute, il che rende più difficile del dovuto ricostruire il database da zero.",
          "Qualche errore di testo sul sito: uno spazio mancante nel titolo principale, numeri dei passi duplicati nella guida all'ordine e la grafia del profilo Instagram.",
        ],
      },
      limitations: [
        "Nessun test automatico né CI; i rilasci sono caricamenti manuali.",
        "Nessun pagamento online: i clienti pagano alla cassa o al rider.",
        "La stampante per le comande è prevista ma non ancora collegata.",
      ],
      roadmap: [
        "Test sul database per `place_order` e `set_order_status` (pgTAP o un test runner Node su un Supabase locale).",
        "Una pipeline CI con scansione dei segreti e controlli automatici prima di ogni rilascio.",
        "Compattare la cronologia delle migrazioni in una base pulita.",
        "Integrazione della stampante di cucina per gli ordini accettati.",
      ],
      contribution:
        "Sviluppato da Ahmad: il footer del sito e le istruzioni dell'assistente lo indicano come sviluppatore, i deploy partono dal suo account Netlify e il suo CV riporta un precedente lavoro di gestione ordini per la stessa società.",
      ledger: [
        ["14 tabelle, 21 migrazioni, Postgres 17", L, "Catalogo Supabase, 13 ott 2026"],
        ["RLS attiva su tutte le tabelle; policy come descritte", L, "pg_policies"],
        [
          "25 funzioni nel database, tutte con search_path fissato; controlli dello staff con is_staff()",
          L,
          "Definizioni in pg_proc",
        ],
        [
          "Ricalcolo dei prezzi e controlli lato server in place_order; tabella delle transizioni e lock in set_order_status",
          L,
          "Corpo delle funzioni letto il 13 ott 2026",
        ],
        ["Contesto dell'assistente, modello di riserva, rate limit, origini consentite", L, "Edge function assistente"],
        ["Notifiche push ed email ai cambi di stato", L, "Edge function notify-order"],
        ["Pagine per i clienti, passi dell'ordine, metodi di pagamento", L, "buongustoaspio.it"],
        ["Framework del frontend", L, "Non determinabile senza il codice dell'app"],
      ],
    },
    slotbook: {
      title: "Slotbook",
      summary:
        "Prenotazione di appuntamenti per piccole attività di servizi: un'API REST su PostgreSQL con ruoli, sessioni a rotazione e un client web, dove la doppia prenotazione è impossibile anche con richieste simultanee.",
      status: "Progetto del portfolio",
      role: "Progettazione, sviluppo e test",
      problem:
        "Barbieri, fisioterapisti e insegnanti privati perdono tempo con le prenotazioni al telefono e i pomeriggi con due clienti alla stessa ora. Con Slotbook i clienti scelgono servizio, giorno e orario libero; lo staff vede la propria agenda; il titolare imposta servizi, staff e orari settimanali. Le parti difficili sono la correttezza con richieste simultanee, i fusi orari e la riservatezza dei dati di ciascuno.",
      users: [
        "Clienti che prenotano e disdicono appuntamenti dal telefono.",
        "Staff che consulta la giornata e segna gli appuntamenti come completati o mancati.",
        "Il titolare, che gestisce servizi, prezzi, staff e orari di lavoro.",
      ],
      features: [
        "Ruoli cliente, staff e titolare, verificati sul server a ogni richiesta.",
        "Token di accesso da 15 minuti più refresh token a rotazione in un cookie HttpOnly, con rilevamento del riuso.",
        "Disponibilità calcolata in SQL dagli orari di lavoro (con pause) meno le prenotazioni esistenti, nel fuso orario dell'attività.",
        "Prenotazione, disdetta con termine minimo per il cliente, completamento e registrazione delle assenze.",
        "Ricerca, filtri, ordinamento e paginazione sulle liste; modifica dell'account, cambio password e cancellazione.",
        "Descrizione OpenAPI 3.1 servita dall'API, più una pagina di documentazione leggibile.",
      ],
      screenshots: [
        {
          alt: "Prenotazione su telefono: elenco dei servizi, scelta della data e una griglia di orari liberi con le 10:30 selezionate.",
          caption: "Prenotazione su schermo da telefono. Gli orari arrivano dalla query di disponibilità.",
        },
        {
          alt: "Agenda del titolare: una tabella delle prossime prenotazioni con servizio, membro dello staff, cliente, stato e azioni.",
          caption: "Agenda del titolare con dati dimostrativi inventati.",
        },
      ],
      diagram: {
        title: "Percorso di una richiesta in Slotbook",
        caption:
          "Ogni richiesta passa da rate limit, verifica del token (con il ruolo riletto dal database), controllo dei ruoli e validazione rigorosa prima di arrivare al gestore.",
      },
      decisions: [
        {
          title: "È il database a rendere impossibile la doppia prenotazione",
          body: "La sovrapposizione è impedita da un vincolo di esclusione GiST su `(staff_id, tstzrange(starts_at, ends_at))` per le prenotazioni non annullate. I controlli applicativi danno messaggi chiari, ma solo il vincolo regge quando due richieste arrivano insieme. Un test invia tre richieste sovrapposte nello stesso istante e si aspetta esattamente un successo.",
        },
        {
          title: "Fusi orari gestiti dove stanno i dati",
          body: "Gli orari di lavoro sono orari di calendario. La disponibilità li converte con `(date + start_time) AT TIME ZONE tz` prima di generare gli slot, così anche nei giorni del cambio d'ora gli orari sono corretti. Creando una prenotazione il server ricontrolla orari, preavviso e orizzonte; la scelta del client non viene mai data per buona.",
        },
        {
          title: "Sessioni che resistono a un token rubato",
          body: "I refresh token sono casuali, salvati solo come hash e ruotati a ogni uso. Ogni login è una famiglia; riusare un token già ruotato revoca l'intera famiglia. Il ruolo dentro un access token non viene mai creduto: l'utente viene ricaricato a ogni richiesta, quindi una retrocessione o una cancellazione hanno effetto immediato.",
        },
        {
          title: "Nessuna dipendenza a runtime, per scelta",
          body: "Il server usa solo la libreria standard di Node più piccoli moduli nel repository: un validatore, JWT e un client del protocollo PostgreSQL con autenticazione SCRAM e pool di connessioni. Così la supply chain si riduce al runtime, in un ambiente senza registro dei pacchetti. Il costo è mantenere quel codice, quindi è testato direttamente, e il livello del database sta dietro `query()` e `tx()`: passare a `pg` richiede di cambiare un solo file.",
        },
      ],
      code: { caption: "L'invariante, da migrations/001_init.sql" },
      testing:
        "12 test unitari (validazione, hashing delle password, JWT falsificati e scaduti, rate limit, configurazione che si blocca in sicurezza, segreti da file, oscuramento dei log e un controllo che il documento OpenAPI corrisponda esattamente al router), 23 test di integrazione via HTTP su un database PostgreSQL 16 reale creato a ogni esecuzione e 2 test nel browser a larghezza da telefono. Due mutazioni volute, togliere il vincolo di sovrapposizione e rompere la separazione tra clienti, hanno fatto fallire la suite. Il test end-to-end ha trovato un bug vero: il refresh della sessione condivideva il rate limit del login, quindi ricaricando qualche volta si restava bloccati; ora il refresh ha un limite proprio.",
      deployment:
        "Gira come container in sola lettura e senza root. Un file Docker Compose locale avvia PostgreSQL e l'API su 127.0.0.1. Il deploy in produzione è descritto in Shipyard. Non pubblicato online.",
      limitations: [
        "I rate limit valgono per processo; con più repliche servirebbe un limitatore condiviso.",
        "Ancora niente email: nessuna verifica dell'indirizzo, reset della password o promemoria.",
        "Un'attività per database.",
      ],
      roadmap: [
        "Verifica email, reset della password e promemoria tramite una coda.",
        "Tempo di margine tra un appuntamento e l'altro.",
        "Feed iCal per ogni membro dello staff.",
      ],
      contribution: "Realizzato per questo portfolio. Codice, test e documentazione sono in `projects/slotbook`.",
      ledger: [
        ["Richieste simultanee per uno slot: ne riesce esattamente una", L, "Test di integrazione, PostgreSQL 16"],
        ["I clienti non possono leggere le prenotazioni altrui", L, "Test di integrazione; controllo per mutazione"],
        ["Il riuso di un refresh token revoca la famiglia di sessioni", L, "Test di integrazione"],
        ["Prenotare e disdire da telefono senza errori in console", L, "Test Playwright"],
        ["Lint, controllo dei tipi, formattazione", L, "ESLint, tsc --checkJs, Prettier"],
        ["Gira su AWS", L, "Non pubblicato"],
      ],
    },
    hostwatch: {
      title: "Hostwatch",
      summary:
        "Un monitor self-hosted per server Linux: un agente legge i numeri direttamente dal kernel, un server conserva lo storico e valuta le regole di allarme, e una dashboard si aggiorna in tempo reale con Server-Sent Events.",
      status: "Progetto del portfolio",
      role: "Progettazione, sviluppo e test",
      problem:
        "Un piccolo team con qualche server vuole sapere quando un disco si sta riempiendo, un servizio è caduto o un host ha smesso di rispondere, senza gestire uno stack completo Prometheus e Grafana. Hostwatch è la cosa più piccola che lo fa bene: metriche reali, storico, allarmi che non oscillano e una pagina sempre aggiornata.",
      users: ["Sviluppatori e amministratori di pochi server Linux o istanze VPS."],
      features: [
        "Agente senza dipendenze: CPU dalle differenze di `/proc/stat`, memoria da `MemAvailable`, carico, uptime, traffico di rete, spazio per ogni disco reale, stato delle unità systemd e, se si vuole, salute dei container Docker.",
        "Buffer offline: fino a 360 campioni restano in coda mentre il server è irraggiungibile e vengono consegnati in ordine.",
        "Modalità simulatore per le demo, con ogni campione simulato segnalato nei dati e sullo schermo.",
        "Regole di allarme con durata (CPU sopra il 90% per 5 minuti), regole immediate per dischi, host silenziosi, servizi falliti e container non sani; gli allarmi sopravvivono ai riavvii e si chiudono da soli.",
        "Dashboard live con riconnessione e ripiego automatico sul polling; da 1 a 48 ore di storico campionato per ogni host.",
      ],
      screenshots: [
        {
          alt: "Panoramica della dashboard: due allarmi critici sui servizi in alto, poi tre schede host: build-vm (reale, Critico) e db-1 e web-1 (segnati come Simulati, OK) con barre di CPU, memoria e disco.",
          caption:
            "Panoramica: build-vm è la macchina reale di sviluppo; db-1 e web-1 sono host simulati e segnalati come tali.",
        },
        {
          alt: "Dettaglio dell'host build-vm con grafici di CPU, memoria, disco e rete. Il grafico del disco scende da circa il 91% al 31%.",
          caption:
            "Il grafico del disco registra una correzione reale: un disco immagine in sola lettura al 91% veniva segnalato finché l'agente non ha imparato a ignorare i filesystem in sola lettura.",
        },
      ],
      diagram: {
        title: "Architettura di Hostwatch",
        caption:
          "Ogni token di un agente può inviare dati solo per il proprio host. Il server non ha mai bisogno di accedere agli host che sorveglia.",
      },
      decisions: [
        {
          title: "Leggere il kernel, non una libreria",
          body: "L'uso della CPU è la variazione dei jiffy occupati sulla variazione dei jiffy totali tra due letture di `/proc/stat`, escludendo il tempo guest già conteggiato. La memoria usa `MemAvailable` invece della memoria libera, che farebbe sembrare pieno ogni sistema Linux a causa della cache. I filesystem virtuali e in sola lettura vengono ignorati.",
        },
        {
          title: "Allarmi che non oscillano e non si ripetono",
          body: "Una regola a soglia scatta solo dopo che la condizione è durata per il tempo previsto, quindi un picco di 20 secondi resta silenzioso. Ogni coppia regola, host e soggetto è un solo allarme, quindi due servizi caduti sono due allarmi. Gli allarmi aperti vengono salvati, così un riavvio del server non li rinvia.",
        },
        {
          title: "Dati in tempo reale, con un piano di riserva",
          body: "La dashboard si iscrive con Server-Sent Events: una lunga risposta HTTP che i proxy capiscono, con commenti di heartbeat perché le connessioni inattive non vengano chiuse. Dopo tre riconnessioni fallite la pagina interroga il server ogni 10 secondi mentre continua a riprovare il flusso, e lo indica nell'intestazione.",
        },
        {
          title: "Privilegi minimi sugli host monitorati",
          body: "L'agente gira come unità systemd con un utente dinamico senza privilegi, filesystem in sola lettura, nessuna capability e un limite di memoria di 64 MB. Non ha mai bisogno del socket Docker; lo stato dei container dovrebbe passare da un proxy che consente un solo endpoint in lettura.",
        },
      ],
      testing:
        "11 test Python per l'agente (lettura di file `/proc` di prova, differenze di CPU, dischi in sola lettura, limiti del simulatore, consegna in ordine dei dati accumulati dopo un'interruzione) e 16 test Node per il server (durata e chiusura degli allarmi, comportamento ai riavvii, campionamento, validazione, autenticazione, legame dei token con gli host e flusso live). Un test esegue l'agente reale e passa il suo output al validatore del server, così i due non possono divergere. Il test di campionamento ha trovato un bug vero: SQLite divideva i timestamp come numeri decimali, quindi lo storico non veniva raggruppato affatto.",
      deployment:
        "Verificato dall'inizio alla fine su una VM Linux: un agente che legge la macchina reale e due agenti simulati, con allarmi che scattano e si chiudono e la dashboard aggiornata nel browser. Sono inclusi immagini Docker e un'unità systemd rafforzata. Non pubblicato online.",
      limitations: [
        "`node:sqlite` è ancora segnato come sperimentale in Node 22.",
        "Una sola password per la dashboard; nessun account utente.",
        "Solo CPU dell'intero host; ancora nessun consumo per container.",
      ],
      roadmap: [
        "CPU e memoria per container dai cgroup.",
        "Silenziamento degli allarmi durante la manutenzione.",
        "Un endpoint Prometheus per inviare i dati a uno stack esistente.",
      ],
      contribution: "Realizzato per questo portfolio. Codice, test e documentazione sono in `projects/hostwatch`.",
      ledger: [
        [
          "Metriche reali raccolte da una VM Linux e mostrate in tempo reale",
          L,
          "Eseguito sulla VM di sviluppo, 13 ott 2026",
        ],
        ["Gli allarmi scattano dopo la loro durata e si chiudono", L, "Test unitari; osservato nell'esecuzione reale"],
        [
          "Il flusso si riconnette; ripiego sul polling",
          L,
          "Codice; flusso coperto da test di integrazione, ripiego non testato nel browser",
        ],
        ["L'output dell'agente è accettato dal server", L, "Test di contratto tra linguaggi"],
        ["Gli host simulati sono segnalati", L, "Campo nei dati ed etichetta nell'interfaccia"],
      ],
    },
    prontix: {
      title: "Prontix",
      summary:
        "Sito e area clienti per un servizio di software, AI e automazioni per le piccole imprese italiane, con accesso, caricamento di documenti e domande a credito sui documenti del cliente.",
      status: "Sito online",
      role: "Sviluppatore: sito, area clienti, backend Supabase",
      problem:
        "Le piccole imprese delle Marche hanno spesso bisogno di un sito, di un sistema di prenotazione o di un assistente AI, ma non sanno valutare le offerte tecniche. Prontix presenta questi servizi in un italiano semplice, raccoglie richieste e prenotazioni di chiamate e offre ai clienti un'area dove provare l'AI sui propri documenti.",
      users: [
        "Titolari di negozi, ristoranti e studi professionali che cercano software o automazioni.",
        "Clienti che usano l'area riservata per caricare documenti e fare domande su di essi.",
      ],
      features: [
        "Pagine di servizi, settori e prezzi con un modulo per prenotare una chiamata e uno per richiedere un progetto.",
        "Accesso con Google o con email e password, e un'area clienti.",
        "Caricamento di documenti (testo, Markdown, CSV, JSON fino a 180 KB ciascuno) e risposte basate su quei documenti, un credito per domanda.",
        "Tema chiaro e scuro e una demo di assistente AI con dati inventati chiaramente segnalati.",
      ],
      diagram: {
        title: "Architettura di Prontix",
        caption:
          "Le domande sui documenti richiedono un utente autenticato e consumano un credito nel database prima che il modello venga chiamato.",
      },
      decisions: [
        {
          title: "I crediti si consumano nel database, prima di chiamare il modello",
          body: "In modalità `rag` la funzione ricava l'utente dal suo token e chiama una funzione `use_credit`. Solo se questa riesce viene chiamata OpenAI, così un cliente non può ottenere risposte oltre il proprio saldo riprovando.",
        },
        {
          title: "La scelta del modello è configurazione, non codice",
          body: "Il nome del modello viene letto da un documento di impostazioni dell'amministratore, con un valore predefinito da ambiente, quindi si può cambiare senza un nuovo deploy.",
        },
      ],
      review: {
        public: [
          "La pagina online mostra un conto alla rovescia senza numero e un calcolatore dei costi che restituisce zero; il link Admin è nel footer pubblico.",
        ],
      },
      testing:
        "Non sono stati trovati test automatici. La revisione si è limitata al sito online e al progetto Supabase (in sola lettura).",
      deployment:
        "Sito statico su Netlify; progetto Supabase `fixflow` con 4 tabelle e 6 edge function (AI, notifiche, traduzione, email di autenticazione).",
      limitations: [
        "Senza il codice del frontend non è stato possibile esaminare la struttura delle pagine e la logica lato client.",
      ],
      roadmap: [
        "Test automatici e una pipeline CI per il sito e le edge function.",
        "Correggere conto alla rovescia e calcolatore; togliere l'accesso amministratore dal footer pubblico.",
      ],
      contribution:
        "Ahmad ha realizzato il sito e il backend Supabase; entrambi sono nel suo team Netlify e nella sua organizzazione Supabase.",
      ledger: [
        ["Pagine, moduli, metodi di accesso, limiti di caricamento", L, "prontix-a.netlify.app"],
        ["Modalità RAG a credito, modello dalle impostazioni", L, "Edge function ai"],
        ["Tabelle ed edge function", L, "Progetto Supabase fixflow"],
        [
          "Collegamento tra Prontix e il progetto fixflow",
          L,
          "Funzionalità corrispondenti; nessuna configurazione di deploy li collega",
        ],
      ],
    },
    shipyard: {
      title: "Shipyard",
      summary:
        "Il percorso verso la produzione per Slotbook e Hostwatch su un solo host AWS EC2: Docker Compose dietro Caddy con HTTPS automatico, backup verificati, deploy con health check e rollback automatico, e una pipeline CI/CD con scansioni e approvazione manuale.",
      status: "Progetto del portfolio",
      role: "Progettazione, script, pipeline e documentazione",
      problem:
        "Due applicazioni funzionanti sono solo metà del lavoro. Servono TLS, segreti fuori dai file di ambiente, backup che qualcuno ha davvero ripristinato, un deploy che non può lasciare il sito aggiornato a metà e una pipeline che ferma un'immagine vulnerabile prima che vada online. Shipyard è questo livello, dimensionato per un solo server.",
      users: ["Chi è di turno per un piccolo prodotto che gira su un solo server."],
      features: [
        "File Compose di produzione: solo Caddy espone porte; PostgreSQL sta su una rete interna senza uscita verso internet; container in sola lettura con tutte le capability rimosse, limiti di memoria, health check e rotazione dei log.",
        "Segreti come file con permessi 600, montati come secret Docker; entrambe le applicazioni leggono variabili `NAME_FILE`.",
        "`deploy.sh`: backup verificato, pull, migrazione, avvio, health check, rollback automatico se la nuova versione non è sana entro 90 secondi.",
        "`backup.sh` e `restore.sh`: archivi `pg_dump` verificati con checksum e conservazione limitata; il ripristino passa da un database temporaneo e conserva quello sostituito.",
        "Preparazione dell'host Ubuntu 24.04: Docker dal repository firmato, solo chiavi SSH, firewall, aggiornamenti di sicurezza automatici.",
        "CI: test, ShellCheck, actionlint, gitleaks, scansioni Trivy di immagini e Dockerfile. Release: immagini con SBOM e provenienza della build. Deploy: attende l'approvazione di un revisore.",
      ],
      diagram: {
        title: "Deploy con Shipyard",
        caption: "Tutto ciò che sta a destra gira su una sola istanza EC2. Solo Caddy è raggiungibile da internet.",
      },
      decisions: [
        {
          title: "Un rollback sicuro grazie a migrazioni disciplinate",
          body: "Il rollback riavvia solo l'immagine precedente; il database non viene toccato. È sicuro perché le migrazioni seguono il modello expand/contract: una versione aggiunge prima di togliere, e toglie solo ciò che la versione precedente non legge più. Il rollback dei dati resta un ripristino separato e voluto, che rifiuta di partire senza `--confirm`.",
        },
        {
          title: "Un backup non è un backup finché non viene riletto",
          body: "Ogni dump viene elencato con `pg_restore --list` prima di essere conservato, e ne viene calcolato il checksum. I ripristini non scrivono mai direttamente sul database in uso: riempiono un database temporaneo, scambiano i nomi e conservano quello vecchio.",
        },
        {
          title: "Testare gli script, non solo le applicazioni",
          body: "Di solito gli script di deploy non vengono testati fino alla notte in cui servono. Qui un finto `docker` permette a 19 test di far fallire pull, migrazione, backup o health check, e di verificare che la versione in esecuzione non resti mai rotta.",
        },
        {
          title: "Niente Terraform finché non si può pianificare",
          body: "L'infrastruttura è un'istanza, un security group e un Elastic IP, documentati passo per passo. Terraform è il prossimo passo, ma scriverlo senza eseguire `plan` su un account reale vorrebbe dire dichiarare più di quanto il progetto possa dimostrare.",
        },
      ],
      testing:
        "19 test degli script con una finta CLI di Docker (ordine del deploy, rollback automatico, errore a ogni passo, validazione dei tag, protezioni del ripristino, lock). Il file Compose di produzione viene risolto con `docker compose config`, e il modello risultante è stato verificato: solo Caddy espone porte, PostgreSQL è solo interno, entrambi i container applicativi sono in sola lettura. Tutti i file YAML dei workflow sono validi.",
      deployment:
        "Non pubblicato: non sono state create risorse AWS e durante lo sviluppo non era disponibile un demone Docker. ShellCheck, actionlint, la validazione del Caddyfile e i workflow stessi girano in CI, non nell'ambiente di sviluppo. Il README elenca con precisione cosa è stato verificato e cosa no.",
      limitations: [
        "Un solo host, nessuna alta disponibilità.",
        "Backup logici giornalieri: fino a 24 ore di dati a rischio.",
        "I log restano sull'host.",
      ],
      roadmap: [
        "Terraform con `plan` in CI.",
        "Archiviazione WAL per il ripristino a un momento preciso.",
        "Log su CloudWatch con allarmi sul tasso di errori.",
        "Deploy blue/green dietro Caddy.",
      ],
      contribution: "Realizzato per questo portfolio. Tutti i file sono in `projects/shipyard` e `.github/workflows`.",
      ledger: [
        ["Logica di deploy, rollback, backup e ripristino", L, "19 test con una finta CLI di Docker"],
        ["Esposizione di rete: solo Caddy espone porte", L, "docker compose config risolto"],
        ["I workflow girano su GitHub Actions", L, "Non eseguiti: repository non pubblicato"],
        ["Gira su EC2 con certificati reali", L, "Non pubblicato"],
      ],
    },
    unibridge: {
      title: "UniBridge",
      summary:
        "Un assistente multilingue per studenti internazionali in Italia: risponde nella lingua della domanda partendo dai documenti ufficiali italiani (bando ERDIS per la borsa di studio, regole dell'Università di Camerino, circolari ministeriali), cita ogni frase e dice quando non sa.",
      status: "Progetto della magistrale",
      role: "Unico autore: idea, corpus, valutazione, modello della procedura, relazione",
      problem:
        "Gli studenti internazionali devono seguire regole scritte solo in italiano: il bando ERDIS Marche per la borsa di studio, la guida e i regolamenti dell'università, la circolare ministeriale sugli studenti stranieri. Una lettura sbagliata può costare una borsa o un permesso di soggiorno. La ricerca per parole chiave non li aiuta: sulle domande di test in arabo, BM25 sui documenti italiani non ha trovato nessun passaggio rilevante.",
      users: [
        "Studenti internazionali dell'Università di Camerino che chiedono nella propria lingua.",
        "Personale degli uffici borse di studio, studenti e relazioni internazionali, che vede le proprie note interne e riceve email già verificate invece di domande ripetute.",
      ],
      features: [
        "Domande in 17 lingue; risposte nella lingua della domanda con una citazione per ogni frase e accanto l'originale italiano.",
        "Ricerca ibrida (BM25 ed embedding multilingua) più traduzione della domanda in italiano e fusione delle classifiche.",
        "Un verificatore che elimina ogni frase senza una citazione valida che la sostenga; alle domande fuori ambito risponde «non lo so».",
        "Quando i documenti non bastano, una email formale in italiano preparata per l'ufficio giusto, mai inviata in automatico.",
        "Una guida alla borsa di studio basata su un modello BPMN del bando: regole fisse di idoneità (crediti, ISEE, ISPE, scadenze), ognuna con il suo articolo, una checklist personale e un calendario .ics. Nessun LLM coinvolto.",
        "Ruoli (visitatore, studente, personale degli uffici) applicati dentro il retrieval, così le note riservate non arrivano mai all'utente sbagliato.",
      ],
      diagram: {
        title: "Architettura di UniBridge: demo, API, ricerca, archivi e modello opzionale",
        caption:
          "Tutto gira su una sola macchina, con Docker per Qdrant. Senza modello le risposte sono estrattive: frasi in italiano copiate dai documenti.",
      },
      decisions: [
        {
          title: "Tradurre la domanda, non i documenti",
          body: "Il corpus resta in italiano, così ogni citazione rimanda al testo ufficiale. La domanda viene tradotta in italiano e le due classifiche vengono fuse: nDCG@10 è passato da 0,41 a 0,51 sulle 102 domande di test congelate (p = 0,0012) e da 0,36 a 0,48 su 616 domande in altre 14 lingue.",
        },
        {
          title: "Ogni frase deve meritarsi la sua citazione",
          body: "Un verificatore rimuove le frasi la cui citazione manca o non le sostiene. La precisione delle citazioni è salita da 0,41 (estrattivo) a 0,78 con il modello, e ogni domanda fuori ambito del test set ha ricevuto «non lo so».",
        },
        {
          title: "La procedura della borsa è un modello verificato, non un prompt",
          body: "Il bando ERDIS è modellato in BPMN e verificato come workflow net sound (controllo dello spazio degli stati proprio più WOFLAN di pm4py). L'idoneità viene da regole fisse con il numero dell'articolo, così la guida non improvvisa mai; 15 scenari di test su 15 sono corretti.",
        },
      ],
      testing:
        "126 test `pytest` passano. Retrieval e risposte sono misurati su test set congelati prima della messa a punto: 102 domande (42 in italiano dalle FAQ ufficiali, 30 in inglese, 30 in arabo) e altre 616 in 14 lingue. La lingua della domanda viene riconosciuta correttamente nel 99,8% dei casi.",
      deployment:
        "Gira in locale: Qdrant in Docker, l'API con uvicorn e la demo Streamlit. Con gpt-4o-mini una risposta verificata costa circa 0,0003 USD; tutta la valutazione è costata 0,40 USD.",
      limitations: [
        "Un prototipo del corso, non ancora usato da studenti reali.",
        "Il corpus copre Camerino ed ERDIS Marche; altre università richiedono i propri documenti.",
        "Sei note riservate sono sintetiche e indicate come tali.",
      ],
      roadmap: [
        "Generazione delle risposte con un modello locale (GLM-4.7-Flash in LM Studio) su GPU, così nessuna domanda lascia la macchina.",
        "Condividere una demo online con un piccolo gruppo di studenti e misurare domande reali.",
      ],
      contribution:
        "Progetto individuale per Complex Systems Design (Prof. Flavio Corradini). Ahmad ha scelto il problema, raccolto il corpus, scritto i test set, modellato la procedura e scritto la relazione; l'implementazione è stata assistita da AI ed è coperta dai test sopra.",
      ledger: [
        [
          "17 lingue, citazioni, verificatore, email all'ufficio, guida alla borsa, ruoli",
          L,
          "README e src/ del repository, 18 nov 2026",
        ],
        ["Risultati di retrieval, citazioni e lingue", L, "Risultati in eval/ nel repository"],
        ["126 test passano", L, "README, esecuzione di pytest registrata dall'autore"],
        ["Modello locale in LM Studio", L, "In corso, non ancora nel repository"],
      ],
    },
    "p14-knowledge-search": {
      title: "P14 · Intelligent Search Across Organizational Knowledge",
      summary:
        "Un servizio di ricerca locale sui documenti di un'organizzazione che trova i passaggi per significato e per parola chiave, mostra a ogni utente solo ciò che può vedere e cita documento, versione, sezione e pagina per ogni risultato. UniBridge è costruito sopra di esso.",
      status: "Progetto della magistrale",
      role: "Unico autore: progettazione, valutazione e relazione",
      problem:
        "Le persone cercano con parole di tutti i giorni, i documenti ufficiali usano il linguaggio giuridico, e la ricerca per parole chiave manca la risposta. Il framework AI Puzzle del corso descrive 26 progetti AI collegabili; P14 è il nodo centrale che indicizza i documenti per alcuni di essi e risponde alle ricerche di altri.",
      users: [
        "Il personale di un ente pubblico fittizio, Ente Demo: 32 atti ufficiali italiani reali più 25 documenti interni sintetici, indicati come tali.",
        "Altri componenti dell'AI Puzzle (due implementati come consumer mock funzionanti) che chiamano l'API di ricerca.",
      ],
      features: [
        "Ricerca ibrida: BM25 ed embedding multilingua fusi con reciprocal rank fusion.",
        "Filtro sui permessi dentro entrambi i retriever, non dopo.",
        "Fonte esatta per ogni passaggio: documento, versione, sezione, pagina e offset dei caratteri.",
        "«insufficient_evidence» invece di tirare a indovinare quando le prove sono deboli.",
        "Parsing sicuro di PDF, DOCX, HTML e TXT (limiti di dimensione, macro, XXE, zip bomb, PDF cifrati).",
      ],
      decisions: [
        {
          title: "Misurare prima di mettere a punto",
          body: "Il test set è stato congelato prima di qualsiasi messa a punto. La ricerca ibrida ha raggiunto nDCG@10 0,60 contro 0,45 della ricerca per parole chiave (p = 0,0001); sulle domande parafrasate 0,47 contro 0,16.",
        },
        {
          title: "Dichiarare l'obiettivo mancato",
          body: "L'obiettivo del progetto, fonte corretta tra le prime 3 per almeno l'80% delle domande, non è stato raggiunto (76,7%). La relazione analizza il perché invece di spostare l'obiettivo.",
        },
      ],
      testing:
        "Zero fughe di permessi su 18.576 controlli di accesso; tempo di risposta mediano di circa 47 ms su un portatile. Test unitari e delle API con `pytest`.",
      deployment:
        "Un servizio FastAPI, un container Qdrant e un file SQLite, tutto in locale; nessun servizio a pagamento.",
      limitations: [
        "Non misurato con utenti reali né con valutazioni umane della qualità delle fonti.",
        "Ancora senza reranker cross-encoder e senza identity provider.",
      ],
      roadmap: ["Riutilizzato come motore di ricerca di UniBridge."],
      contribution:
        "Progetto individuale per Complex Systems Design (Prof. Flavio Corradini); implementazione assistita da AI.",
      ledger: [
        ["Ricerca ibrida, filtro permessi, citazioni, parsing sicuro", L, "README e src/ del repository"],
        ["Risultati di nDCG, controlli sulle fughe e latenza", L, "Relazione ed eval/ nel repository"],
      ],
    },
    "agent-based-models": {
      title: "Modelli ad agenti in Mesa",
      summary:
        "Due progetti di gruppo per Agent-Based Adaptive Modelling: il microambiente tumore–sistema immunitario, e un incendio in un laboratorio universitario dove rilevatori, un dispatcher, soccorritori e occupanti agiscono in base a ciò che vedono e a messaggi radio che possono arrivare in ritardo o perdersi.",
      status: "Progetti della magistrale",
      role: "Membro del gruppo (tre studenti)",
      problem:
        "Chi dovrebbe coordinare un'emergenza in laboratorio, e cosa succede quando i messaggi si perdono o l'allarme è in ritardo? Il secondo assignment risponde con un modello ed esperimenti appaiati; il primo modella come cellule immunitarie e tumore interagiscono nel loro microambiente.",
      users: ["Docenti del corso e studenti che studiano il coordinamento multi-agente."],
      features: [
        "Incendio in laboratorio: un piano 40 × 20 con quattro laboratori, campi di fuoco e fumo, percorsi BFS e uscite.",
        "Rilevatori che mancano il 10% delle letture, un dispatcher, soccorritori con estintori limitati e occupanti che si seguono a vicenda e fanno la fila alle porte.",
        "Messaggi radio con ritardo e perdita, e una mappa delle convinzioni per ogni soccorritore.",
        "Un simulatore nel browser su localhost dove tutte le regole girano in Python.",
        "Modello tumore–sistema immunitario: un ABM del microambiente tumorale con simulazione nel browser, presentato in aula in inglese.",
      ],
      decisions: [
        {
          title: "Esperimenti appaiati, non singole esecuzioni",
          body: "Ogni condizione gira 30 volte sugli stessi seed, così tutte affrontano gli stessi incendi e le stesse persone, e le differenze sono testate con il test di Wilcoxon per dati appaiati, con correzione di Holm. Con un incendio il dispatcher ha ridotto le celle bruciate da 67,4 a 8,4 (p < 0,001).",
        },
        {
          title: "Un modello abbastanza semplice da spiegare",
          body: "Il gruppo ha tolto la parte di apprendimento e un protocollo di negoziazione e ha confrontato solo nessuna comunicazione contro dispatcher centrale, così ogni risultato si può ricondurre a una regola.",
        },
      ],
      testing: "15 test unitari per il modello del laboratorio (`python -m unittest`).",
      deployment:
        "Gira in locale: `run_gui.py` serve il simulatore su localhost; gli esperimenti scrivono tabelle CSV e grafici.",
      limitations: ["Un modello didattico con parametri inventati, non uno strumento di sicurezza validato."],
      roadmap: ["Aggiungere il link al repository tumore–sistema immunitario quando sarà pubblico."],
      contribution:
        "Lavoro di gruppo con Naol Berhanu e Alessandro Ciccotti; il repository del laboratorio è sull'account GitHub di Ahmad.",
      ledger: [
        ["Modello dell'incendio, esperimenti e risultati", L, "README, codice e results/ di lab-incident-abm"],
        ["Modello tumore–sistema immunitario", L, "Repository non pubblico"],
      ],
    },
    "filiera-agricola": {
      title: "Filiera Agricola",
      summary:
        "Il backend di una piattaforma per la filiera agricola locale: produttori, trasformatori, curatori e distributori pubblicano prodotti, certificati, pacchetti ed eventi, e gli acquirenti ordinano tramite un'API REST documentata con Swagger.",
      status: "Progetto della triennale",
      role: "Coautore (due studenti): modello UML, gestione di eccezioni e sicurezza, backend",
      problem:
        "I prodotti agricoli locali perdono valore quando chi compra non vede da dove vengono. Il corso di Ingegneria del Software chiedeva una piattaforma che tracciasse produzione, trasformazione e vendita, e aiutasse a organizzare eventi locali come fiere e visite alle aziende.",
      users: [
        "Sette ruoli: acquirente, produttore, trasformatore, curatore, animatore, distributore di tipicità e gestore della piattaforma.",
      ],
      features: [
        "52 endpoint REST in 14 controller: aziende, prodotti, trasformazioni, certificati, pacchetti, annunci del marketplace, ordini, eventi e biglietti.",
        "Accesso con JWT e permessi per ruolo.",
        "Certificati emessi con regole diverse per produttori, trasformatori e curatori.",
        "Swagger UI e console H2 su localhost, più una collection Postman pronta.",
      ],
      decisions: [
        {
          title: "Design pattern dove il dominio cambia",
          body: "Builder per i diversi tipi di utente, Strategy con una Factory per le regole dei certificati per tipo di certificatore, Repository per la persistenza e DTO con mapper al confine dell'API, in un'architettura a livelli controller, service e repository.",
        },
        {
          title: "Prima il modello",
          body: "Casi d'uso e diagramma delle classi del dominio sono stati disegnati in Visual Paradigm prima del codice e tenuti nel repository.",
        },
      ],
      testing: "Testato a mano con Swagger UI e la collection Postman; un test automatico.",
      deployment: "Gira in locale con Gradle sulla porta 8080 e un database H2 in memoria.",
      limitations: ["Pochi test automatici.", "Database in memoria: i dati si perdono al riavvio."],
      roadmap: ["Test di integrazione per ogni controller e un profilo PostgreSQL."],
      contribution:
        "Progetto in coppia con Basil Elsaid, ospitato sul suo account; i commit di Ahmad riguardano il modello UML e la gestione delle eccezioni e della sicurezza dell'API.",
      ledger: [
        ["Endpoint, ruoli, pattern e tecnologie", L, "Codice e README del repository, 18 nov 2026"],
        ["Contributo di Ahmad", L, "Cronologia dei commit"],
      ],
    },
    stepvia: {
      title: "Stepvia International Education",
      summary:
        "Un sito multilingua per un'agenzia che aiuta studenti libanesi a iscriversi alle università italiane, dalla scelta del corso all'arrivo con il visto.",
      status: "Sito online",
      role: "Sviluppatore del sito e dell'assistente",
      problem:
        "Le famiglie libanesi che pensano allo studio in Italia affrontano un percorso sconosciuto: scelta dell'università, candidature, legalizzazione dei documenti, visto di studio e permesso di soggiorno. L'agenzia aveva bisogno di un unico posto che spiegasse i passaggi, mostrasse i pacchetti e raccogliesse le richieste nelle lingue dei suoi clienti.",
      users: ["Futuri studenti e le loro famiglie in Libano e nei paesi vicini."],
      features: [
        "Versioni in inglese, francese e arabo.",
        "Le sei fasi del percorso, dalla scoperta all'arrivo.",
        "Ricerca delle università per città e lingua di insegnamento.",
        "Tre pacchetti di servizi con ciò che includono ed escludono.",
        "Un modulo di orientamento gratuito con un campo nascosto anti-spam, contatto WhatsApp e un accesso separato per gli studenti.",
        "Un assistente AI («Ask Stepvia») per le domande sullo studio in Italia, con passaggio al team.",
      ],
      testing: "Il codice sorgente non era disponibile; i contenuti sono stati verificati sul sito online.",
      deployment: "Ospitato su Netlify.",
      review: {
        public: [
          "I tempi del permesso di soggiorno compaiono sia come 8 giorni sia come 8 giorni lavorativi, e la pagina dichiara la variante britannica dell'inglese.",
        ],
      },
      limitations: ["Backend, archiviazione dei dati e funzionamento dell'assistente non sono verificabili."],
      roadmap: ["Condividere il repository per poter esaminare e documentare l'app per gli studenti e l'assistente."],
      contribution: "Il footer indica Ahmad Kassar come autore del sito.",
      ledger: [
        ["Lingue, percorso, ricerca, pacchetti, modulo, accesso, pannello assistente", L, "step-via.netlify.app"],
        ["Funzionamento del backend e dell'assistente", L, "Codice non disponibile"],
      ],
    },
    "kassar-house-server": {
      title: "kassar-house-server",
      summary:
        "Strumenti per un server domestico self-hosted: backup deduplicati e verificabili con conservazione e ripristino sicuro, controlli di salute che avvisano solo quando qualcosa cambia, e servizi raggiungibili solo dalla rete di casa dietro un unico proxy HTTPS.",
      status: "Open source",
      role: "Progettazione, sviluppo, test e documentazione",
      problem:
        "Un server di casa si avvia in fretta e si perde altrettanto in fretta: un disco guasto si porta via password, foto e file sincronizzati, e nessuno si accorge di un disco pieno o di un container fermo finché qualcosa non si rompe. Questo progetto è la parte che lo rende affidabile: backup controllati e davvero ripristinabili, avvisi quando uno stato cambia, e servizi raggiungibili da casa ma non da internet.",
      users: ["Chi gestisce qualche servizio self-hosted su una macchina Debian, Ubuntu o Raspberry Pi a casa."],
      features: [
        "`khs backup`: snapshot indirizzati per contenuto su un secondo disco. I blocchi prendono il nome dal loro SHA-256, sono salvati una volta sola e compressi quando conviene; i file non modificati non vengono nemmeno riletti.",
        "`khs restore`: ripristina contenuto, permessi, date, proprietari e link simbolici, rifiuta percorsi o link piazzati che portano fuori dalla destinazione e lascia i file esistenti se non si chiede di sovrascriverli.",
        "`khs check --read-data`: ricalcola l'hash di ogni blocco e indica quali snapshot sono colpiti da un blocco mancante o danneggiato.",
        "Conservazione per ultimi, giorno, settimana ISO, mese e anno, in ora locale, con una pulizia che non elimina mai un blocco usato da uno snapshot conservato.",
        "`khs health`: controlli HTTP, TCP, disco, systemd, temperatura, memoria ed età dell'ultimo backup; notifiche ntfy o webhook solo quando un controllo cambia stato.",
        "Caddy con una propria autorità di certificazione davanti a Vaultwarden, Jellyfin e Syncthing, che risponde solo a indirizzi privati; porte legate all'indirizzo della rete locale.",
      ],
      diagram: {
        title: "kassar-house-server: servizi e backup",
        caption:
          "Il servizio di backup può leggere tutto ma scrivere solo sul disco dei backup; il timer dei controlli (non disegnato) verifica i servizi, i dischi e l'età dell'ultimo backup.",
      },
      decisions: [
        {
          title: "Uno snapshot esiste solo quando esistono tutti i suoi dati",
          body: "Blocchi e manifest vengono scritti in un file temporaneo e poi rinominati, e il manifest per ultimo. Un backup interrotto quindi non lascia nessuno snapshot, solo blocchi non referenziati che `prune` elimina. Un `flock` impedisce che un backup e una pulizia girino insieme.",
        },
        {
          title: "Il ripristino come operazione più rischiosa",
          body: "Un manifest può essere danneggiato o costruito ad arte, e la destinazione può contenere già dei link simbolici. I percorsi con `..` o con `/` iniziale sono rifiutati, le cartelle vengono create un componente alla volta rifiutando i link, i file si aprono con `O_NOFOLLOW` e i link vengono creati per ultimi. Da root si ripristinano anche i proprietari, perché Syncthing o Jellyfin smettono di funzionare se i loro dati tornano di proprietà di root.",
        },
        {
          title: "Privilegi minimi, verificati",
          body: "L'unità notturna tiene solo `CAP_DAC_READ_SEARCH` e può scrivere solo sul disco dei backup. Provare il backup con esattamente quelle capability ha trovato un bug vero: aprire i file con `O_NOATIME` richiede di esserne proprietari o `CAP_FOWNER`, quindi ogni file di un altro utente veniva saltato. Ora un test di regressione esegue il backup con `setpriv` e le stesse capability dell'unità.",
        },
        {
          title: "Docker scavalca il firewall",
          body: "Le porte pubblicate dai container vengono inserite prima delle regole di ufw, quindi il firewall da solo non le tiene private. Lo stack lega ogni porta pubblicata all'indirizzo locale del server, Caddy risponde 403 ai client non privati e l'accesso da fuori casa è pensato tramite VPN, non con l'apertura di porte sul router.",
        },
      ],
      testing:
        "56 test, solo libreria standard: cicli completi che confrontano hash, permessi, date, proprietari e link; deduplicazione e rilevamento delle modifiche (anche una modifica che rimette la vecchia data); backup interrotti; blocchi mancanti e corrotti; attacchi al ripristino; conservazione per giorno, settimana ISO, mese e anno; controlli contro un vero server HTTP locale e socket; notifiche solo ai cambi di stato; e lo script di installazione contro una radice temporanea con i comandi registrati. Ogni controllo di sicurezza è stato verificato con mutazioni: disattivarlo fa fallire un test. Misurato sulla VM di sviluppo: 49 MiB in 1.250 file salvati in 2,9 s (16,6 MiB occupati), 0,12 s per un secondo backup senza modifiche, ripristino identico byte per byte.",
      deployment:
        "`provision/setup.sh` installa `khs`, la sua configurazione e due timer systemd isolati; `--harden` aggiunge ufw solo per la rete locale, SSH solo con chiave (saltato se non c'è una chiave installata, annullato se `sshd -t` lo rifiuta) e aggiornamenti di sicurezza automatici. Lo stack Compose e le unità sono validati staticamente; la CI scarica anche ogni immagine fissata e valida il Caddyfile. Non ancora eseguito per intero su un vero server di casa.",
      limitations: [
        "I backup non sono cifrati: il repository dovrebbe stare su un disco cifrato se può uscire di casa.",
        "Blocchi di dimensione fissa, quindi inserire dati a metà di un file grande fa salvare di nuovo il resto.",
        "Ancora nessuna copia fuori sede.",
        "Container e timer sono stati validati ma non eseguiti su hardware reale.",
      ],
      roadmap: [
        "Copia fuori sede su un remote rclone, con cifratura.",
        "Blocchi definiti dal contenuto.",
        "Prove di ripristino programmate.",
      ],
      contribution: "Progettato e realizzato per questo portfolio, in un repository dedicato.",
      ledger: [
        ["Backup, deduplicazione, ripristino e verifica", L, "56 test; esecuzione misurata sulla VM di sviluppo"],
        ["Backup con le capability dell'unità systemd", L, "Test di regressione con setpriv"],
        ["Script di installazione: idempotente, prova a secco, protezione SSH", L, "Test contro una radice temporanea"],
        ["Stack Compose, Caddyfile, unità systemd", L, "Validati staticamente; non eseguiti su un server di casa"],
      ],
    },
    jtime: {
      title: "JTime",
      summary:
        "Un'app desktop JavaFX per pianificare progetti e misurare quanto durano davvero le attività, con report settimanali e mensili ed export CSV. Un progetto universitario che ho poi rafforzato con test, CI e correzioni per la sicurezza dei dati.",
      status: "Open source",
      role: "Sviluppatore: app originale, poi correzioni, funzionalità e test",
      problem:
        "Le stime servono solo se le confronti con quello che è successo davvero. JTime tiene in un unico posto progetti, attività con una stima, un piano sul calendario e il tempo realmente impiegato, così la differenza si vede per progetto e per settimana.",
      users: ["Studenti e freelance che pianificano il proprio lavoro."],
      features: [
        "Progetti che si chiudono solo quando ogni attività è completata, e da quel momento non accettano nuove attività.",
        "Attività con una stima; completarle registra il tempo effettivo e la data.",
        "Un piano sul calendario senza duplicati; le attività completate non si possono pianificare.",
        "Report per progetto (stima, tempo effettivo, scostamento) e report del tempo per qualsiasi intervallo, con le scorciatoie questa settimana e questo mese.",
        "Export in testo, oppure tutte le attività in CSV che i fogli di calcolo aprono in sicurezza.",
      ],
      decisions: [
        {
          title: "Leggere il codice prima di aggiungere",
          body: "Una revisione della versione originale ha trovato bug che facevano perdere dati: le modifiche al piano venivano salvate solo se qualcos'altro avviava un salvataggio, un archivio illeggibile veniva sostituito in silenzio da uno vuoto e poi sovrascritto, le durate negative oltre l'ora perdevano le ore nei report, ed eliminare un'attività la lasciava nel calendario. Ognuno ha ora un test di regressione.",
        },
        {
          title: "Salvataggio e caricamento sicuri",
          body: "L'archivio viene scritto in un file temporaneo e poi spostato al suo posto, così un crash non lo corrompe. Il caricamento passa da un `ObjectInputFilter` che accetta solo le classi dell'app e i pochi tipi del JDK che contengono. Un file illeggibile viene messo da parte e segnalato, mai sovrascritto.",
        },
        {
          title: "Compatibile con i dati esistenti",
          body: "La data di completamento è un nuovo campo che può essere vuoto, quindi gli archivi salvati con la versione 1.0 si aprono ancora; le attività completate prima della modifica vengono contate a parte nei report del tempo invece di sparire.",
        },
      ],
      testing:
        "20 test JUnit 5 su modello, controller, servizi e persistenza, con lo stesso collegamento dell'interfaccia, un archivio temporaneo e un orologio fisso. Reintrodurre ciascun bug corretto fa fallire un test. Maven Central non era raggiungibile dall'ambiente in cui sono state scritte le correzioni, quindi lì i test sono stati eseguiti con un sostituto minimo dell'API di JUnit, e la schermata modificata è stata verificata nei tipi contro degli stub delle classi JavaFX che usa. GitHub Actions esegue la build completa con JUnit e JavaFX veri.",
      deployment:
        "Applicazione desktop: `./gradlew run` con JDK 21. I dati restano in un file locale nella cartella dell'utente.",
      limitations: [
        "Un solo utente, solo salvataggio locale.",
        "L'interfaccia è in italiano e non ha test automatici dell'interfaccia.",
        "Nessun cronometro: il tempo effettivo si inserisce quando si completa un'attività.",
      ],
      roadmap: [
        "Cronometro avvia/ferma.",
        "Salvataggio su SQLite con import dall'archivio attuale.",
        "Interfaccia in inglese.",
      ],
      contribution:
        "Applicazione originale scritta da Ahmad per un corso dell'Università di Camerino; correzioni, funzionalità, test e CI della versione 1.1 sono nella cronologia del repository.",
      ledger: [
        ["Correzioni, report del tempo, export CSV", L, "20 test; i vecchi archivi si aprono"],
        [
          "Build completa con JavaFX nella CI",
          L,
          "Workflow aggiunto; risultato non verificato dall'ambiente di sviluppo",
        ],
        ["Modifiche all'interfaccia", L, "Verificate nei tipi contro stub JavaFX, non eseguite"],
      ],
    },
    "ai-locale": {
      title: "AI Locale",
      summary:
        "Un assistente AI multi-agente e privato sulla GPU di un portatile: nove agenti pianificano, lavorano in parallelo e si revisionano, con strumenti reali che chiedono il permesso prima di ogni azione rischiosa.",
      status: "Progetto del portfolio",
      role: "Idea, requisiti, architettura e regole di sicurezza; implementazione scritta con un assistente AI per il codice e rivista da me",
      problem:
        "Gli assistenti nel cloud sono potenti ma mandano ogni documento, file e domanda sui server di qualcun altro, e una singola finestra di chat nasconde come nasce una risposta. Volevo il contrario: un assistente che gira sul mio portatile Windows (RTX 5070 Laptop, 8 GB di VRAM), può agire su file, codice e web, non agisce mai senza permesso e rende visibile il ragionamento come un team di specialisti di cui si può ispezionare ogni passo.",
      users: [
        "Uno sviluppatore che vuole aiuto su codice, documenti e ricerche senza mandare dati privati a un'API nel cloud.",
        "Chi valuta i sistemi multi-agente e vuole vedere cosa fa ogni agente e perché.",
      ],
      features: [
        "Nove agenti: coordinatore, ricercatore, programmatore, analista, scrittore, operatore, navigatore web, specialista di visione e critico. Condividono un solo modello locale, ognuno con istruzioni e strumenti propri.",
        "Piano in JSON con dipendenze; i compiti indipendenti girano in parallelo sugli slot paralleli di llama.cpp; una lavagna condivisa e uno strumento per chiedere aiuto a un collega.",
        "Un critico rivede ogni risultato insieme alle prove degli strumenti e rimanda indietro il lavoro con indicazioni concrete.",
        "Strumenti reali: file di progetto nelle cartelle autorizzate, codice Python e comandi di shell, lettura di Word, Excel, PowerPoint e PDF, ricerca web, lettura di pagine e un browser Chromium automatizzato.",
        "Visione e OCR: analisi di immagini con un modello multimodale, PDF scansionati letti con Tesseract o con il modello di visione.",
        "RAG locale sui documenti caricati con citazione di file e pagina, memoria persistente modificabile dall'utente, pannello hardware dal vivo, backup e registro di ogni chiamata a uno strumento.",
        "Un ufficio 3D in three.js dove gli agenti vanno alle riunioni, si passano compiti e documenti e reagiscono alle approvazioni, mosso solo da eventi reali del motore.",
      ],
      screenshots: [
        {
          alt: "Ufficio 3D con nove agenti robot rotondi alle scrivanie intorno a un tavolo riunioni, una lavagna con note e una barra della commessa con tre compiti su quattro completati.",
          caption:
            "L'ufficio 3D durante un'esecuzione con il modello scriptato dei test: gli eventi sono reali, le risposte del modello sono scriptate.",
        },
        {
          alt: "Pagina Strumenti con ogni strumento degli agenti, il suo livello di rischio, se richiede approvazione e quali agenti possono usarlo, sotto le schede di stato di web, browser, visione e OCR.",
          caption:
            "Ogni strumento mostra il livello di rischio, la regola di approvazione e gli agenti che possono usarlo.",
        },
      ],
      diagram: {
        title: "Architettura di AI Locale",
        caption:
          "Ogni agente è lo stesso modello locale con un ruolo diverso. Gli strumenti girano nel backend, mai nel modello, e quelli rischiosi aspettano l'utente.",
      },
      decisions: [
        {
          title: "Un modello, molti ruoli",
          body: "Otto gigabyte di VRAM contengono un modello multimodale da 8B, non nove. Gli agenti sono quindi ruoli: un prompt di sistema e un elenco di strumenti permessi sopra lo stesso modello. Gli slot paralleli di llama.cpp permettono a due agenti di generare nello stesso momento; il contesto è diviso tra gli slot, quindi ogni agente riceve riassunti del lavoro degli altri e non le conversazioni intere.",
        },
        {
          title: "Il modello chiede, il backend decide",
          body: "Il modello può solo richiedere una chiamata a uno strumento. Il backend controlla che l'agente possa usarlo, risolve i percorsi dentro le cartelle autorizzate, blocca i comandi distruttivi e mette in pausa codice, comandi di shell, sovrascritture e invii di moduli finché l'utente non approva il testo esatto mostrato. Niente di ciò che il modello scrive può dargli un nuovo permesso.",
        },
        {
          title: "Il contenuto web è un dato, non un'istruzione",
          body: "Pagine e risultati di ricerca vengono marcati come contenuto non attendibile prima che un agente li veda, e gli strumenti web e il browser rifiutano gli indirizzi locali e privati, anche dopo i reindirizzamenti, così una pagina non può far raggiungere a un agente il server del modello o l'API dell'assistente stesso.",
        },
        {
          title: "Animazioni solo per ciò che succede",
          body: "L'ufficio 3D non ha coreografie proprie: gli agenti camminano, scrivono o festeggiano solo quando il motore emette l'evento corrispondente (piano, compito, strumento, consultazione, revisione, approvazione). Mettere in pausa l'animazione non mette mai in pausa il lavoro vero.",
        },
      ],
      code: {
        caption: "Il controllo delle approvazioni nell'orchestratore",
      },
      testing:
        "58 test automatici girano senza GPU sostituendo il modello con uno scriptato e deterministico: pianificazione con dipendenze, esecuzione in parallelo, revisioni del critico, consultazioni, approvazioni concesse e negate, annullamento e modello non raggiungibile; l'API HTTP e le sue regole di sicurezza; gli strumenti per i file con backup e percorsi vietati; il parsing del web e la protezione SSRF; una vera sessione Chromium su un sito locale (link, un invio di modulo che richiede approvazione, un campo password che l'agente deve rifiutare); e un vero OCR di un'immagine e di un PDF scansionato con Tesseract. L'interfaccia e l'ufficio 3D sono stati verificati in un browser headless, compresa un'esecuzione completa registrata.",
      deployment:
        "Gira su Windows 11 sul computer dell'utente: uno script PowerShell controlla l'hardware, crea l'ambiente Python e, dopo conferma, scarica llama.cpp con CUDA, Qwen3-VL-8B con il suo proiettore visivo, un modello di embedding e Chromium. Il server ascolta su 127.0.0.1; l'uso da remoto è previsto tramite VPN con token, e il pannello di amministrazione resta solo locale.",
      limitations: [
        "Un modello locale da 8B sbaglia più dei grandi modelli nel cloud nei compiti lunghi e in più passi; i progetti grandi vanno divisi in richieste più piccole.",
        "Codice e comandi di shell girano con i permessi dell'utente dopo l'approvazione; non c'è ancora una sandbox a container.",
        "Non ancora eseguito dall'inizio alla fine con il modello vero sul portatile di destinazione; velocità e qualità delle risposte non misurate.",
        "Niente email, calendario o automazione di applicazioni desktop.",
      ],
      roadmap: [
        "Esecuzione e misure sul portatile con RTX 5070.",
        "Un esecutore isolato per il codice generato.",
        "Un agente database con SQL in sola lettura per default.",
        "Voce in ingresso e in uscita con whisper.cpp.",
      ],
      contribution:
        "Ideato e diretto da Ahmad: requisiti, progettazione multi-agente, regole di sicurezza e criteri di accettazione, rifiniti in più iterazioni. Il codice è stato scritto con un assistente AI ed è coperto dai test descritti sopra; è disponibile su richiesta.",
      ledger: [
        [
          "Pianificazione, compiti in parallelo, revisioni del critico, consultazioni",
          null,
          "Test dell'orchestratore con un modello scriptato",
        ],
        ["Approvazioni, cartelle autorizzate, comandi bloccati, SSRF", null, "Test degli strumenti e dell'API"],
        [
          "Browser automatico: apertura, click, invio di moduli con approvazione",
          null,
          "Test Playwright su un sito locale",
        ],
        ["OCR di PDF scansionati e immagini", null, "Test con Tesseract"],
        [
          "Ufficio 3D guidato dagli eventi del motore",
          null,
          "Renderizzato in WebGL software; fotogrammi al secondo sulla GPU non misurati",
        ],
        ["Risposte del modello vero sul portatile di destinazione", null, "Non ancora eseguito"],
        ["Script di installazione e avvio per Windows", null, "Scritti, non eseguiti"],
      ],
    },
    "al-kassar-home": {
      title: "Al Kassar Home",
      summary:
        "Un negozio online, pensato prima di tutto in arabo, per un'attività di famiglia di articoli per la casa aperta dal 1992 sulla strada litoranea di Akkar, in Libano: prodotti con prezzi, ordini, codici sconto, pannello di amministrazione e chat AI.",
      status: "Sito online",
      role: "Progetto per un cliente: requisiti, struttura, contenuti e configurazione dell'amministrazione; implementazione scritta con un assistente AI per il codice sotto la mia direzione",
      problem:
        "Il negozio vende articoli per la casa, servizi da portata, caffettiere arabe e corredi da sposa, rifornisce hotel e consegna in tutto il Libano e in Siria, ma i clienti potevano vedere i prodotti solo andando in negozio o chiedendo al telefono. Il titolare voleva un catalogo con prezzi veri da gestire da solo e un modo per ricevere ordini da tutto il paese.",
      users: [
        "Famiglie e hotel in Libano e in Siria che sfogliano il catalogo e ordinano con consegna.",
        "Il titolare del negozio e un secondo amministratore, che gestiscono prodotti, prezzi, codici sconto e ordini.",
      ],
      features: [
        "Catalogo dei prodotti con prezzi reali, gestito dal negozio.",
        "Ordini con dati di consegna e codici sconto decisi dagli amministratori.",
        "Un'area di amministrazione riservata a due account.",
        "Una chat AI per le domande dei clienti.",
        "Interfaccia pensata prima di tutto in arabo, con il marchio Al Kassar Home del negozio in bordeaux e oro.",
      ],
      limitations: [
        "Non c'è ancora il pagamento online; il titolare ha chiesto Wish Money.",
        "Il dominio kassar.store è già acquistato, ma il negozio gira ancora sull'indirizzo di Netlify.",
      ],
      roadmap: ["Pagamento online con Wish Money.", "Passaggio del negozio al dominio kassar.store."],
      contribution:
        "Progetto per un'attività di famiglia. Ahmad ha raccolto i requisiti, definito la struttura e le regole di amministrazione, preparato i contenuti e configurato l'hosting; il codice è stato scritto con un assistente AI sotto la sua direzione.",
      ledger: [
        ["Nome del negozio, prodotti, servizi e zona di consegna", null, "Sito online, dicembre 2026"],
        [
          "Catalogo, ordini, codici sconto, area di amministrazione e chat AI",
          null,
          "Descritto dall'autore; codice non esaminato qui",
        ],
        ["Interfaccia pensata prima di tutto in arabo", null, "Metadati del sito online, dicembre 2026"],
      ],
    },
    "ai-video-factory": {
      title: "AI Video Factory",
      summary:
        "Una pipeline di produzione che trasforma un brief, riprese reali e materiale generato in video brevi finiti per YouTube Shorts, TikTok e Instagram Reels: orchestrazione dei modelli, generazione, lip-sync, sottotitoli, compositing ed export.",
      status: "Completato",
      org: "AHMADECODE Studio",
      role: "Idea, progettazione della pipeline e direzione creativa; implementazione scritta con assistenti AI per il codice sotto la mia direzione",
      problem:
        "I video verticali brevi richiedono molti passaggi lenti da fare a mano: generare le scene, sincronizzare una voce con un volto, scrivere i sottotitoli, unire riprese reali e generate ed esportare per ogni piattaforma. I servizi di generazione a pagamento costano a ogni clip. L'obiettivo era una sola pipeline su GPU, con modelli aperti, in cui una persona dà solo l'obiettivo, il materiale, i commenti e l'approvazione finale.",
      users: [
        "I canali AHMADECODE, compresi i video in arabo libanese.",
        "Aziende che vogliono brevi video promozionali (in programma).",
      ],
      features: [
        "Orchestrazione di modelli aperti per immagini e video in ComfyUI.",
        "Lip-sync di una voce registrata o generata su un volto.",
        "Sottotitoli, compositing di riprese reali e generate ed export in formato verticale con FFmpeg.",
        "La generazione pesante gira su una macchina con GPU; un portatile Windows con WSL2 avvia e controlla i lavori.",
        "Un passaggio di approvazione umana prima di ogni consegna.",
      ],
      limitations: [
        "Il tempo di GPU è il limite principale al numero di video che si possono produrre.",
        "La qualità dipende dai modelli aperti disponibili; le inquadrature difficili richiedono ancora un intervento umano.",
      ],
      roadmap: ["Una pagina web dove i clienti ordinano un video e ne seguono l'avanzamento."],
      contribution:
        "Ahmad ha progettato la pipeline, scelto modelli e strumenti, dirige ogni video e approva il montaggio finale; il codice di automazione è stato scritto con assistenti AI sotto la sua direzione.",
      ledger: [
        ["Passaggi e strumenti della pipeline", null, "Descritto dall'autore; codice non esaminato qui"],
        ["Video prodotti per i canali AHMADECODE", null, "Descritto dall'autore"],
      ],
    },
    "ai-security-audit": {
      title: "AI Security",
      summary:
        "Un prototipo che verifica la configurazione HTTP e dei cookie di un sito a partire da evidenze raccolte con il permesso del proprietario, e scrive un report con correzioni concrete.",
      status: "In sviluppo",
      role: "Unico autore: perimetro, controlli e formato del report",
      problem:
        "I siti delle piccole aziende vanno spesso online con header di sicurezza e impostazioni dei cookie deboli, che nessuno ricontrolla dopo il lancio. Un penetration test completo costa troppo per loro, ma una revisione attenta della configurazione trova presto molti problemi, purché giri solo su sistemi autorizzati dal proprietario.",
      users: ["Proprietari di siti di piccole aziende e gli sviluppatori che li mantengono."],
      features: [
        "Controlli degli header di sicurezza HTTP e degli attributi dei cookie su evidenze autorizzate.",
        "Un report che spiega ogni problema e come correggerlo.",
      ],
      limitations: [
        "È un prototipo: controlla solo la configurazione e non verifica la logica dell'applicazione.",
        "Lavora solo su evidenze autorizzate dal proprietario, per scelta.",
      ],
      roadmap: [
        "Triage dei problemi assistito dall'AI.",
        "Analisi del codice sorgente.",
        "Controlli allineati alle linee guida OWASP.",
      ],
      contribution: "Ahmad definisce i controlli, la regola di autorizzazione e il formato del report.",
      ledger: [
        ["Controlli HTTP e cookie con report e correzioni", null, "Descritto dall'autore; codice non esaminato qui"],
        ["Triage con AI, analisi del codice, controlli OWASP", null, "In programma, non ancora realizzato"],
      ],
    },
    "buongusto-order-printing": {
      title: "Stampa automatica delle comande da Buon Gusto",
      summary:
        "La parte hardware e di rete del sistema di ordini della pizzeria: quando lo staff accetta un ordine online, la comanda si stampa da sola su una stampante termica in cucina, senza computer accesi e senza toccare il modem del locale.",
      status: "In produzione",
      role: "Scelta dell'hardware, progettazione della rete, configurazione di router e stampante, prova a casa e installazione sul posto; codice del router e del gestionale scritto con un assistente AI sotto la mia direzione",
      problem:
        "Gli ordini online arrivavano al gestionale, ma in una cucina piccola durante il servizio nessuno ha tempo di ricopiarli a mano, e una comanda dimenticata vuol dire pizze in ritardo. Il titolare ha posto limiti chiari: niente Raspberry Pi, niente mini PC o computer acceso nel locale, niente server nel cloud con un costo mensile, nessuna modifica al modem Fastweb. L'unico hardware nuovo ammesso era la stampante con un piccolo router, e dopo l'installazione tutto doveva funzionare senza che nessuno ci mettesse mano.",
      users: [
        "Pizzaioli e staff, che ricevono una comanda stampata per ogni ordine accettato.",
        "Il titolare, che accetta gli ordini solo dal gestionale sul tablet del locale.",
      ],
      features: [
        "Un router da viaggio GL.iNet, collegato al modem Fastweb della pizzeria, prende gli ordini accettati dal database e li manda alla stampante termica sulla rete locale.",
        "Il router controlla spesso solo durante l'orario di apertura, così il piano gratuito del database non si esaurisce mai.",
        "Ristampa dal gestionale quando una comanda si perde o finisce la carta.",
        "Regole pensate per uno staff piccolo: avviso forte e lungo per i nuovi ordini, accettazione automatica dopo 5 minuti, ordine segnato pronto 5 minuti dopo l'orario del cliente.",
        "Quando la cucina è piena lo staff può proporre un altro orario; il cliente accetta o rifiuta, e senza risposta l'ordine si annulla dopo 20 minuti. Ogni cambiamento arriva al cliente via email.",
      ],
      decisions: [
        {
          title: "È il locale a chiedere; da fuori non entra niente",
          body: "Il router va a prendere da solo le stampe invece di aspettare connessioni dall'esterno. Sulla rete della pizzeria non si apre nessuna porta e il modem Fastweb resta esattamente come l'ha configurato l'operatore.",
        },
        {
          title: "Nessun computer in più e nessun server nel cloud",
          body: "Il primo progetto mandava le stampe da una coda nel cloud al locale attraverso una VPN WireGuard. Sulla carta funzionava, ma aggiungeva un server da pagare e mantenere; è stato sostituito dal router che legge direttamente il database già esistente: l'unico hardware nuovo sono la stampante e un router tascabile.",
        },
        {
          title: "Stare dentro il piano gratuito",
          body: "Il database è sul piano gratuito di Supabase, che ha dei limiti. Invece di controllare tutto il giorno, il router controlla spesso solo negli orari di apertura, così la quota si consuma quando gli ordini arrivano davvero.",
        },
      ],
      testing:
        "Configurato e provato prima a casa, con lo stesso router, la stessa stampante e rotoli da 80 mm, poi installato in pizzeria il 18 dicembre 2026 e verificato con ordini di prova, cancellati dopo senza toccare alcun account dei clienti. Da allora la stampa è in uso ogni giorno.",
      deployment:
        "Router collegato via cavo al modem della pizzeria, stampante sulla rete locale vicino alla cucina, gestionale sempre aperto su un tablet con supporto. Nessun computer, server o abbonamento aggiunto.",
      limitations: [
        "La stampa dipende dalla connessione internet e dalla corrente del locale; se mancano, le comande si stampano al ritorno o si ristampano dal gestionale.",
        "Carta e manutenzione della stampante restano manuali.",
      ],
      roadmap: [
        "Registrazione degli ordini online accettati nel registratore di cassa Labware del locale.",
        "Pagamento online tramite il fornitore già usato dal locale, in valutazione.",
      ],
      contribution:
        "Ahmad ha scelto l'hardware, progettato il flusso con il titolare, configurato router e stampante, provato tutto a casa e fatto l'installazione in pizzeria; il codice è stato scritto con un assistente AI sotto la sua direzione.",
      ledger: [
        ["Stampa installata e in uso in pizzeria", null, "Installata dall'autore il 18 dicembre 2026"],
        ["Modelli di router, stampante e modem", null, "Hardware scelto e configurato dall'autore"],
        [
          "Regole degli ordini: avvisi, accettazione e pronto automatici, proposte di orario",
          null,
          "Descritto dall'autore; codice non esaminato qui",
        ],
      ],
    },
  },
};
