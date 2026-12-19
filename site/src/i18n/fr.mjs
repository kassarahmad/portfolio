// Traduction française. Même structure que le contenu anglais de src/content ;
// la build échoue s'il manque une phrase. Noms de technologies et code inchangés.

const L = null;

export default {
  profile: {
    role: "Ingénieur logiciel : développement full-stack, intégration de l'IA, Linux et infrastructure cloud",
    availability: "Ouvert aux postes junior en Italie ou à distance",
    location: "Ancône, Italie",
    lede:
      "Je construis des logiciels que des entreprises utilisent chaque jour : chez Hyperlean, un assistant RAG qui répond aux ingénieurs à partir de leur documentation technique ; " +
      "pour une pizzeria d'Ancône, une plateforme de commande avec ses règles dans la base de données et un assistant IA ; et des services que je déploie moi-même avec Docker sur Linux et AWS. " +
      "Licence en informatique à l'Université de Camerino ; actuellement en master.",
    about: [
      "J'aime la partie du logiciel qui commence une fois la démo terminée : rendre les réponses fiables, garder les coûts prévisibles, décider de ce qui se passe quand un service tombe, et pouvoir redéployer demain. Chez Hyperlean, cela voulait dire nettoyer la documentation PDF et Excel avant qu'elle n'atteigne le modèle, limiter par utilisateur une API payante et apprendre à l'assistant à dire quand il ne sait pas. Pour un restaurant, cela voulait dire imposer les prix et les états des commandes dans la base de données, pour qu'un navigateur modifié ne puisse pas les changer.",
      "J'ai surtout travaillé pour des PME : un éditeur de logiciels industriels, un restaurant qui reçoit des commandes chaque soir, une agence qui répond aux familles en trois langues, une marque qui vend des outils d'IA. Je cherche un poste junior en développement full-stack, backend, IA ou platform engineering, pour continuer à apprendre auprès de personnes qui gèrent des systèmes plus grands que les miens.",
    ],
    languages: [
      ["Arabe", "langue maternelle"],
      ["Italien", "C2, maîtrise"],
      ["Anglais", "B2, professionnel"],
      ["Français", "B1, niveau de travail"],
    ],
  },
  skillGroups: [
    {
      title: "Langages",
      items: [
        ["Python", L, "Backend RAG d'Hyperlean (FastAPI) ; UniBridge, P14, modèles multi-agents"],
        ["TypeScript / JavaScript", L, "Edge functions et applications web de Buon Gusto et Prontix"],
        ["SQL et PL/pgSQL", L, "Buon Gusto : 25 fonctions en base, contraintes et politiques d'accès"],
        ["VB.NET", L, "Intégration au client de bureau d'Hyperlean"],
        ["Java", L, "Filiera Agricola : backend REST en Spring Boot"],
        ["C++", L, "Cours en ligne"],
      ],
    },
    {
      title: "IA et données",
      items: [
        ["Retrieval-augmented generation", L, "Assistant d'Hyperlean ; réponses de Buon Gusto ; citations d'UniBridge"],
        ["API OpenAI, embeddings", L, "Hyperlean, Buon Gusto, Prontix ; modèle de secours"],
        ["Base vectorielle Qdrant", L, "Hyperlean ; recherche hybride d'UniBridge et P14"],
        ["Évaluation de la recherche (nDCG, jeux de test figés)", L, "UniBridge, P14"],
        ["Ingestion de documents (PDF, Excel)", L, "Chaîne d'extraction et de normalisation d'Hyperlean"],
        ["Maîtrise des coûts et des abus", L, "Quotas Redis chez Hyperlean ; limites Postgres chez Buon Gusto"],
        ["Modélisation multi-agents (Mesa)", L, "Modèles d'incendie en laboratoire et tumeur–système immunitaire"],
        ["LLM locaux et appels d'outils multi-agents", L, "AI Locale : llama.cpp, neuf agents, approbations"],
      ],
    },
    {
      title: "Backend",
      items: [
        ["FastAPI", L, "API RAG d'Hyperlean avec rôles et contrôles de santé ; UniBridge"],
        ["Spring Boot, JPA", L, "Filiera Agricola"],
        ["PostgreSQL", L, "Buon Gusto (Postgres 17)"],
        ["Supabase : Auth, RLS, Edge Functions", L, "Buon Gusto, Prontix"],
        ["API REST et OpenAPI", L, "Hyperlean (Swagger UI) ; Filiera Agricola, UniBridge"],
        ["Redis", L, "Limites de requêtes et quotas de tokens par utilisateur chez Hyperlean"],
        ["Temps réel : Web Push", L, "Notifications de Buon Gusto"],
        ["Modèles de processus : BPMN, réseaux de Petri", L, "Procédure de bourse d'UniBridge"],
      ],
    },
    {
      title: "Linux, cloud et livraison",
      items: [
        ["AWS EC2, groupes de sécurité", L, "Backend et Qdrant d'Hyperlean"],
        ["Docker et Docker Compose", L, "Qdrant chez Hyperlean ; UniBridge et P14"],
        ["Durcissement Linux (UFW, SSH, mises à jour)", L, "Hôte EC2 d'Hyperlean"],
        ["Netlify", L, "Buon Gusto (domaine propre), Prontix, Stepvia, ce site"],
      ],
    },
    {
      title: "Matériel, réseaux et informatique sur site",
      items: [
        [
          "Imprimantes thermiques et impression automatique des commandes",
          null,
          "Buon Gusto : imprimante réseau installée dans la pizzeria",
        ],
        [
          "Routeurs et OpenWrt (GL.iNet), LAN et Wi-Fi",
          null,
          "Routeur d'impression de Buon Gusto ; home lab avec des routeurs TIM, Technicolor et WindTre",
        ],
        ["Serveurs virtuels : AWS EC2 et VPS", null, "Backend d'Hyperlean sur EC2 ; VPS prévu pour AI Video Factory"],
        ["VPN (WireGuard)", null, "Conçu pour la liaison à distance de l'imprimante ; accès distant à AI Locale"],
        [
          "Serveurs physiques et maintenance",
          null,
          "Home lab en construction : stockage sur le routeur, sauvegardes et un serveur dédié",
        ],
        ["Caisses enregistreuses (Labware)", null, "Technicien de la caisse de la pizzeria"],
      ],
    },
  ],
  experience: [
    {
      when: "2026 – aujourd'hui",
      title: "Développeur logiciel, projets clients",
      org: "Pizzeria Buon Gusto, Prontix, Stepvia International Education",
      points: [
        "Conception et réalisation de la plateforme de commande et du back-office de la Pizzeria Buon Gusto : Supabase Postgres avec 14 tables, row-level security sur chaque table, prix calculés côté serveur, machine à états des commandes imposée par la base, stock, créneaux et zones de livraison.",
        "Ajout d'un assistant OpenAI qui ne répond qu'à partir du menu, du stock et des commandes en temps réel, avec modèle de secours et limites contre les abus ; notifications push et e-mail à chaque changement d'état ; chat en direct qui passe le client à l'équipe.",
        "Réalisation du site et de l'espace client de Prontix (connexion Google et e-mail, envoi de documents, questions payées en crédits sur les documents du client) et du site de Stepvia en anglais, français et arabe.",
        "Installation de l'impression automatique des commandes dans la pizzeria : une imprimante thermique sur le réseau local et un routeur GL.iNet branché au modem Fastweb du local qui imprime les commandes acceptées sans ordinateur allumé ; testée d'abord à domicile, utilisée chaque jour depuis décembre 2026.",
      ],
    },
    {
      when: "oct. 2025 – mars 2026",
      title: "Développeur de chatbots IA et de logiciels",
      org: "Hyperlean S.r.l.",
      points: [
        "Conception et développement d'un assistant virtuel RAG pour une application industrielle d'estimation des coûts et de devis : backend FastAPI, base vectorielle Qdrant et modèles OpenAI, intégré au client de bureau VB.NET existant.",
        "Construction de la chaîne d'ingestion pour la documentation PDF, Excel et texte (extraction, normalisation, découpage, embeddings), en corrigeant l'extraction bruitée des PDF et des tableurs qui dégradait la recherche.",
        "Déploiement sur AWS EC2 avec Docker et une sécurité en couches (groupes de sécurité, clés d'API, UFW) ; ajout de limites par utilisateur et de quotas quotidiens de tokens dans Redis, d'un modèle de secours, de plafonds de réponse et d'un point de contrôle de santé.",
        "Ajout d'un glossaire technique multilingue appliqué après la génération, de bases de connaissances séparées pour la production et le développement, et évaluation de l'assistant par des conversations guidées. Le projet est devenu mon mémoire de licence.",
      ],
    },
    {
      when: "sept. 2024 – févr. 2025",
      title: "Développeur logiciel",
      org: "Food & More di Mahfouz Oussama S.A.S.",
      points: [
        "Travail sur une application de gestion des commandes : analyse des besoins, fonctionnalités principales, tests fonctionnels et débogage.",
        "Réalisation d'interfaces web en HTML, CSS et JavaScript, intégration d'une base de données relationnelle et gestion du code avec Git.",
      ],
    },
  ],
  education: [
    {
      when: "juil. 2026 – aujourd'hui",
      title: "Master en informatique (LM-18)",
      org: "Université de Camerino",
      note: "Parcours Intelligence artificielle. Projets de cours : UniBridge, P14, modèles multi-agents avec Mesa.",
    },
    {
      when: "2023 – 2026",
      title: "Licence en informatique (L-31)",
      org: "Université de Camerino",
      note: "Mémoire : « Conception et évaluation expérimentale d'un assistant virtuel RAG au service d'un outil de devis industriel ». Directeur : Prof. Lorenzo Rossi.",
    },
  ],
  certifications: [
    { title: "Java Programming and Software Engineering Fundamentals", org: "Duke University sur Coursera" },
    { title: "Beginning C++ Programming – From Beginner to Beyond", org: "Cours en ligne" },
  ],
  projects: {
    "hyperlean-rag-assistant": {
      title: "Assistant RAG pour l'estimation des coûts industriels",
      summary:
        "Un assistant virtuel développé chez Hyperlean qui répond aux questions sur une application industrielle d'estimation des coûts et de devis en s'appuyant uniquement sur sa documentation, déployé sur AWS avec maîtrise des coûts et des abus. C'est aussi mon mémoire de licence.",
      status: "Livré chez Hyperlean",
      role: "Développeur : backend RAG, chaîne d'ingestion, intégration au client de bureau, déploiement AWS, évaluation",
      org: "Hyperlean S.r.l.",
      problem:
        "Les ingénieurs qui estiment des coûts de production travaillent dans une application de bureau technique, pleine de paramètres, de règles de validité et d'étapes de configuration. Le savoir nécessaire existe, mais il est dispersé entre manuels PDF, tableaux Excel de paramètres et notes de procédure : chaque doute oblige à interrompre la tâche pour chercher. Un chatbot générique répondrait avec aplomb mais sans lien avec la documentation de l'entreprise, et en estimation des coûts un paramètre inventé peut changer un devis. Le but était un assistant intégré à l'application, qui réponde à partir de la documentation et dise clairement quand la réponse n'y figure pas.",
      users: [
        "Les utilisateurs de l'application d'estimation et de devis qui ont besoin de procédures, de définitions et d'étapes de configuration pendant leur travail.",
        "Les administrateurs qui tiennent à jour la base de connaissances et le glossaire technique.",
      ],
      features: [
        "Questions posées depuis l'application de bureau VB.NET existante, en gardant les derniers échanges comme contexte de conversation.",
        "Réponses fondées sur les passages retrouvés dans la documentation (Retrieval-Augmented Generation), avec des étapes numérotées pour les procédures.",
        "Une réponse explicite « absent de la documentation » pour les questions hors base de connaissances, plutôt qu'une supposition.",
        "Ingestion des documents PDF, Excel et texte par une seule chaîne : extraction, nettoyage, découpage, embeddings, stockage dans Qdrant.",
        "Réponses dans la langue de la question ; un glossaire technique contrôlé garde les termes métier cohérents d'une langue à l'autre.",
        "Rôles séparés pour l'interrogation et l'administration, bases de connaissances distinctes pour la production et le développement, et un point de contrôle qui vérifie chaque dépendance.",
      ],
      diagram: {
        title: "Architecture de l'assistant RAG",
        caption:
          "Le client de bureau ne parle qu'au backend. Clés, recherche, prompts et limites sont tous sur le serveur : l'assistant peut évoluer sans livrer un nouveau client.",
      },
      decisions: [
        {
          title: "Le client ne touche jamais au modèle ni à la base",
          body: "Les premiers prototypes appelaient l'API du modèle directement depuis le client de bureau. La version finale a tout placé derrière FastAPI : le client envoie une question avec une clé d'API et reçoit une réponse. Les clés OpenAI et Qdrant restent sur le serveur, et les changements de découpage, de prompts ou de recherche atteignent tous les utilisateurs sans nouvelle version du client.",
        },
        {
          title: "La qualité des données d'abord",
          body: "L'extraction brute des PDF produisait des mots coupés, des en-têtes répétés et des espacements aléatoires ; celle des fichiers Excel des lignes de cellules vides `| | |`. Les deux polluaient les embeddings. Un extracteur PDF page par page avec normalisation et un extracteur Excel qui réécrit les lignes en phrases `champ : valeur` ont rendu la recherche nettement plus pertinente. La leçon principale du mémoire : la qualité des réponses se joue à l'ingestion, avant même le modèle.",
        },
        {
          title: "Dire « je ne sais pas » est une fonctionnalité",
          body: "Le prompt système n'autorise que des réponses tirées du contexte retrouvé et demande au modèle de signaler quand la documentation ne couvre pas la question. Lors de l'évaluation, une question sur le prix de la licence, absent de la documentation, a reçu un constat explicite de cette lacune plutôt qu'un chiffre plausible.",
        },
        {
          title: "Des coûts maîtrisés dans le backend, pas par l'espoir",
          body: "Un modèle peu coûteux traite les questions courantes, avec un modèle plus puissant en secours. La sortie est plafonnée (300 à 600 tokens, selon un niveau de verbosité). Redis impose 20 questions par utilisateur toutes les deux heures et un quota quotidien de tokens par utilisateur ; l'ingestion des administrateurs n'y est pas soumise. Budget et liste de modèles autorisés chez le fournisseur sont un filet de sécurité, pas le seul contrôle.",
        },
        {
          title: "La terminologie corrigée après la génération, pas par le prompt",
          body: "Les tests multilingues montraient la bonne langue mais des termes techniques instables, moitié en anglais, moitié traduits. Plutôt que de forcer le prompt, une collection séparée dans Qdrant contient les paires de termes validées par langue et par client ; après la génération, les termes trouvés sont remplacés de façon déterministe. Les identifiants sont dérivés du client, de la langue et du terme : recharger un CSV met à jour les entrées au lieu de les dupliquer.",
        },
        {
          title: "Une défense en couches sur AWS",
          body: "Qdrant tourne auto-hébergé dans Docker sur EC2, après un prototype sur Qdrant Cloud. L'accès est restreint trois fois : le groupe de sécurité (SSH depuis une seule adresse, Qdrant uniquement depuis des adresses autorisées), une clé d'API Qdrant obligatoire et un pare-feu UFW qui refuse tout par défaut sur l'hôte, avec des mises à jour régulières et des instantanés du volume pour la restauration.",
        },
      ],
      code: { caption: "Limite de requêtes par utilisateur avec Redis (logique du mémoire, Python)" },
      testing:
        "Évalué par des conversations guidées couvrant les usages réels de l'application : une procédure pas à pas, une définition métier, la configuration d'une stratégie d'analyse, un résumé en trois points, une question hors périmètre et des questions en anglais et en français. Chaque réponse a été jugée sur la pertinence, la clarté, le caractère opérationnel, la complétude, le comportement sans information et la cohérence de langue. La question hors périmètre a été traitée sans invention ; les tests de langue ont révélé le problème de terminologie qui a mené au glossaire. Le mémoire précise qu'il s'agit d'une évaluation qualitative sur un ensemble ciblé de cas, pas d'une mesure à grande échelle.",
      deployment:
        "Backend FastAPI et Qdrant auto-hébergé dans Docker sur AWS EC2 ; Redis pour les compteurs ; configuration et secrets en variables d'environnement ; collections séparées pour la production et le développement, pour tester de nouveaux documents sans gêner les utilisateurs ; `/health` vérifie l'API, OpenAI, Qdrant et la collection configurée. La croissance du stockage est estimée à partir du nombre de vecteurs (1 536 dimensions × 4 octets × un facteur de surcoût) et rapportée après chaque test d'ingestion.",
      limitations: [
        "La qualité des réponses dépend de la recherche : si le bon passage n'est pas retrouvé, même un modèle puissant ne peut rien y faire.",
        "La taille des fragments, le chevauchement et les règles de nettoyage doivent être réglés pour chaque type de document.",
        "L'évaluation est qualitative et limitée à des cas représentatifs ; il n'y a pas encore de mesures automatiques de qualité.",
        "Le code source et les captures d'écran appartiennent à l'entreprise et ne sont pas montrés ici.",
      ],
      roadmap: [
        "Mesures automatiques de qualité et un jeu fixe de questions de non-régression.",
        "Cache des questions et embeddings fréquents ; collections par client.",
        "Une bêta avec davantage d'utilisateurs pour recueillir des questions réelles et ambiguës.",
        "Recherche limitée aux documents dans la langue de la question.",
      ],
      contribution:
        "Réalisé pendant mon travail chez Hyperlean S.r.l. (octobre 2025 à mars 2026) et présenté comme mémoire de licence en informatique à l'Université de Camerino : « Conception et évaluation expérimentale d'un assistant virtuel RAG au service d'un outil de devis industriel » (directeur Prof. Lorenzo Rossi, codirectrice Prof. Irene Cappelli). L'application concernée n'est pas nommée, comme dans le mémoire.",
      ledger: [
        ["Architecture : client VB.NET, FastAPI, Qdrant sur EC2, OpenAI", L, "Mémoire, chapitre 4"],
        [
          "Corrections de l'extraction PDF et Excel et leur effet sur la recherche",
          L,
          "Mémoire 4.2, figures 4.2 à 4.4",
        ],
        ["Limite Redis, quota quotidien de tokens, plafonds de sortie, modèle de secours", L, "Mémoire 4.7"],
        ["Glossaire en post-traitement déterministe avec identifiants idempotents", L, "Mémoire 5.2.7"],
        ["Question hors périmètre traitée sans invention", L, "Mémoire, expérience 5"],
        ["Réalisé chez Hyperlean S.r.l.", L, "CV ; déclaré par Ahmad"],
        ["Code source", L, "Propriété de l'entreprise, non disponible"],
      ],
    },
    "buongusto-aspio": {
      title: "Pizzeria Buon Gusto",
      summary:
        "Commande en ligne, back-office pour l'équipe et un assistant IA pour une pizzeria au feu de bois à Aspio, près d'Ancône, en ligne sur son propre domaine.",
      status: "En production",
      role: "Développeur : base de données, edge functions, application web, déploiement",
      problem:
        "La pizzeria prenait les commandes par téléphone et WhatsApp pendant un créneau du soir court et chargé. Elle voulait que les clients commandent depuis leur téléphone à emporter, sur place ou en livraison, voient si la commande était acceptée et obtiennent des réponses sur le menu sans appeler, tandis que l'équipe disposait d'un espace séparé pour gérer commandes, menu, stock et livraisons.",
      users: [
        "Clients de la région d'Ancône qui commandent à emporter, sur place ou en livraison.",
        "L'équipe de la pizzeria, qui accepte ou refuse les commandes, affecte les livreurs et gère le stock depuis un espace que les clients ne voient jamais.",
      ],
      features: [
        "Inscription par code e-mail ou Google ; profil, adresse enregistrée et suppression du compte gérés par le client.",
        "Commande à emporter, sur place ou en livraison par créneaux de 15 minutes, avec zones de livraison par code postal, minimum de commande, frais de livraison et capacité par créneau.",
        "Un suivi des états en direct : reçue, acceptée, prête, en livraison, terminée, ou refusée avec le motif.",
        "Notifications push et e-mails aux couleurs de la pizzeria à chaque changement d'état ; alertes push à l'équipe pour les nouvelles commandes et les demandes d'aide.",
        "Produits marqués épuisés automatiquement quand un ingrédient manque, ou désactivés pour une seule journée.",
        "Un assistant qui répond sur le menu, les allergènes, la livraison et les dernières commandes du client, avec un bouton pour parler à une personne.",
      ],
      diagram: {
        title: "Architecture de Buon Gusto : application web, services Supabase, prestataires externes",
        caption:
          "Clients et équipe utilisent la même application web ; chaque écriture passe par une fonction de la base, et les changements de commande déclenchent les notifications via un webhook de la base.",
      },
      decisions: [
        {
          title: "Les règles métier vivent dans la base, pas dans le navigateur",
          body: "Les clients n'ont aucun droit d'insertion ni de modification sur les commandes. Ils appellent `place_order`, une fonction `SECURITY DEFINER` au `search_path` figé, qui ignore tout prix envoyé par le navigateur et recalcule chaque ligne à partir du menu et des suppléments, puis vérifie les horaires, la zone de livraison par code postal, le délai, la capacité du créneau, le minimum de commande et la disponibilité des ingrédients. Un navigateur modifié ne peut ni changer un prix ni commander un produit épuisé.",
        },
        {
          title: "L'état de la commande est une machine à états avec verrou de ligne",
          body: "`set_order_status` vérifie `is_staff()`, verrouille la ligne de la commande avec `SELECT … FOR UPDATE` et n'autorise que les transitions prévues dans la fonction (par exemple, seules les commandes en livraison peuvent partir en livraison). Si deux membres de l'équipe agissent en même temps sur la même commande, le second reçoit un message clair l'invitant à recharger au lieu d'écraser le premier.",
        },
        {
          title: "Les contraintes en dernière ligne de défense",
          body: "Type de commande, moyen de paiement et état sont des contraintes CHECK, les prix sont des entiers bornés en centimes, le stock ne peut pas devenir négatif et les réglages de livraison ont des plages autorisées. Même un bogue dans une fonction ne peut pas enregistrer une commande impossible.",
        },
        {
          title: "Row-level security sur chaque table",
          body: "Les 14 tables ont la RLS. Menu, zones et réglages sont lisibles par tous ; les clients ne voient que leurs commandes et leur profil (`customer_id = auth.uid()`) ; le stock et ses mouvements sont réservés à l'équipe. L'appartenance à l'équipe est une table séparée, pas un champ qu'un utilisateur pourrait modifier sur son profil.",
        },
        {
          title: "Un assistant qui ne peut répéter que ce que dit la base",
          body: "La fonction `assistente` reconstruit son contexte à partir des tables en direct (en cache 60 secondes) : produits visibles avec prix et allergènes, produits épuisés du jour, suppléments et zones de livraison actives, plus les trois dernières commandes du client connecté. Le prompt interdit d'inventer des prix ou des horaires et invite toujours les personnes allergiques à téléphoner. Il bascule sur un second modèle si le premier échoue et s'arrête aussitôt en cas d'erreur d'authentification ou de quota.",
        },
        {
          title: "Payer l'IA sans subir d'abus",
          body: "Chaque requête est limitée par appelant (25 par heure, identifié par un hachage salé de l'IP pour ne pas stocker les adresses) et globalement (500 par jour), avec une table de compteurs dans Postgres pour que les limites tiennent entre instances de la fonction. Les requêtes ne viennent que des origines du site, et l'historique de conversation est réduit aux 8 derniers messages, avec des limites de longueur.",
        },
      ],
      code: { caption: "Transitions d'état autorisées, extrait de set_order_status en production" },
      testing:
        "Le projet n'a pas encore de suite de tests automatisés. Pour cette revue, j'ai vérifié en lecture seule le schéma, les politiques RLS et les définitions des fonctions en production, et lancé le conseiller de sécurité de Supabase. Ajouter des tests est le premier point de la feuille de route ci-dessous.",
      deployment:
        "L'application web est un unique `index.html` envoyé sur Netlify, servi sur buongustoaspio.it avec une règle de redirection et trois règles d'en-têtes. Les changements de base sont des migrations Supabase (21 à ce jour) ; les edge functions sont déployées sur Supabase avec les secrets en variables d'environnement.",
      review: {
        public: [
          "L'historique des migrations contient des migrations initiales répétées, ce qui complique plus que nécessaire la reconstruction de la base à partir de zéro.",
          "Quelques coquilles sur le site : une espace manquante dans le titre principal, des numéros d'étape en double dans le guide de commande et l'orthographe du compte Instagram.",
        ],
      },
      limitations: [
        "Pas de tests automatisés ni de CI ; les mises en ligne sont des envois manuels.",
        "Pas de paiement en ligne : les clients paient au comptoir ou au livreur.",
        "L'imprimante de bons de cuisine est prévue mais pas encore branchée.",
      ],
      roadmap: [
        "Tests de base de données pour `place_order` et `set_order_status` (pgTAP ou un lanceur de tests Node sur un Supabase local).",
        "Une chaîne CI avec recherche de secrets et contrôles automatiques avant chaque mise en ligne.",
        "Fusionner l'historique des migrations en une base propre.",
        "Intégration de l'imprimante de cuisine pour les commandes acceptées.",
      ],
      contribution:
        "Développé par Ahmad : le pied de page du site et les instructions de l'assistant le désignent comme développeur, les déploiements partent de son compte Netlify, et son CV mentionne un travail antérieur de gestion des commandes pour la même société.",
      ledger: [
        ["14 tables, 21 migrations, Postgres 17", L, "Catalogue Supabase, 13 oct. 2026"],
        ["RLS active sur toutes les tables ; politiques comme décrites", L, "pg_policies"],
        [
          "25 fonctions en base, toutes au search_path figé ; contrôles d'équipe via is_staff()",
          L,
          "Définitions dans pg_proc",
        ],
        [
          "Recalcul des prix et contrôles côté serveur dans place_order ; table des transitions et verrou dans set_order_status",
          L,
          "Corps des fonctions lus le 13 oct. 2026",
        ],
        ["Contexte de l'assistant, modèle de secours, limites, origines autorisées", L, "Edge function assistente"],
        ["Notifications push et e-mail aux changements de commande", L, "Edge function notify-order"],
        ["Pages clients, étapes de commande, moyens de paiement", L, "buongustoaspio.it"],
        ["Framework du frontend", L, "Impossible à déterminer sans le code de l'application"],
      ],
    },
    slotbook: {
      title: "Slotbook",
      summary:
        "Réservation de rendez-vous pour les petites entreprises de services : une API REST sur PostgreSQL avec rôles, sessions renouvelées et un client web, où la double réservation est impossible même sous requêtes simultanées.",
      status: "Projet du portfolio",
      role: "Conception, développement et tests",
      problem:
        "Coiffeurs, kinésithérapeutes et professeurs particuliers perdent du temps avec les réservations par téléphone et les après-midi réservés deux fois. Avec Slotbook, les clients choisissent un service, un jour et un horaire libre ; l'équipe voit son planning ; le responsable définit services, équipe et horaires de la semaine. Les difficultés : l'exactitude sous concurrence, les fuseaux horaires et la confidentialité des données de chacun.",
      users: [
        "Clients qui réservent et annulent des rendez-vous depuis leur téléphone.",
        "Membres de l'équipe qui consultent leur journée et marquent les rendez-vous comme honorés ou manqués.",
        "Le responsable, qui gère services, prix, équipe et horaires.",
      ],
      features: [
        "Rôles client, équipe et responsable, vérifiés par le serveur à chaque requête.",
        "Jetons d'accès de 15 minutes et jetons de rafraîchissement renouvelés dans un cookie HttpOnly, avec détection de réutilisation.",
        "Disponibilités calculées en SQL à partir des horaires (avec pauses) moins les réservations existantes, dans le fuseau horaire de l'entreprise.",
        "Réservation, annulation avec délai minimum pour le client, suivi des rendez-vous honorés et manqués.",
        "Recherche, filtres, tri et pagination sur les listes ; modification du compte, changement de mot de passe et suppression.",
        "Description OpenAPI 3.1 servie par l'API, plus une page de documentation lisible.",
      ],
      screenshots: [
        {
          alt: "Réservation sur téléphone : liste des services, choix de la date et grille d'horaires libres avec 10:30 sélectionné.",
          caption: "Réservation sur un écran de téléphone. Les horaires viennent de la requête de disponibilité.",
        },
        {
          alt: "Planning du responsable : tableau des prochaines réservations avec service, membre de l'équipe, client, état et actions.",
          caption: "Planning du responsable avec des données de démonstration fictives.",
        },
      ],
      diagram: {
        title: "Chemin d'une requête dans Slotbook",
        caption:
          "Chaque requête passe par la limitation de débit, la vérification du jeton (avec le rôle relu en base), le contrôle des rôles et une validation stricte avant d'atteindre le traitement.",
      },
      decisions: [
        {
          title: "C'est la base qui rend la double réservation impossible",
          body: "Le chevauchement est empêché par une contrainte d'exclusion GiST sur `(staff_id, tstzrange(starts_at, ends_at))` pour les réservations non annulées. Les contrôles applicatifs donnent des messages clairs, mais seule la contrainte tient quand deux requêtes arrivent ensemble. Un test envoie trois requêtes qui se chevauchent au même instant et attend exactement un succès.",
        },
        {
          title: "Les fuseaux horaires traités là où vivent les données",
          body: "Les horaires de travail sont des heures locales. Le calcul des disponibilités les convertit avec `(date + start_time) AT TIME ZONE tz` avant de générer les créneaux : les jours de changement d'heure donnent quand même les bons horaires. À la création d'une réservation, le serveur revérifie horaires, délai et horizon ; le choix du client n'est jamais pris pour acquis.",
        },
        {
          title: "Des sessions qui résistent à un jeton volé",
          body: "Les jetons de rafraîchissement sont aléatoires, stockés uniquement sous forme de hachage et renouvelés à chaque usage. Chaque connexion forme une famille ; réutiliser un jeton déjà renouvelé révoque toute la famille. Le rôle inscrit dans un jeton d'accès n'est jamais cru : l'utilisateur est rechargé à chaque requête, donc une rétrogradation ou une suppression prend effet immédiatement.",
        },
        {
          title: "Aucune dépendance à l'exécution, par choix",
          body: "Le serveur n'utilise que la bibliothèque standard de Node et de petits modules du dépôt : un validateur, JWT et un client du protocole PostgreSQL avec authentification SCRAM et pool de connexions. La chaîne d'approvisionnement se réduit ainsi au runtime, dans un environnement sans registre de paquets. Le prix est de maintenir ce code : il est donc testé directement, et la couche base de données se cache derrière `query()` et `tx()`, si bien que passer à `pg` ne touche qu'un fichier.",
        },
      ],
      code: { caption: "L'invariant, extrait de migrations/001_init.sql" },
      testing:
        "12 tests unitaires (validation, hachage des mots de passe, JWT falsifiés et expirés, limitation de débit, configuration qui échoue en sécurité, secrets lus dans des fichiers, masquage des journaux, et vérification que le document OpenAPI correspond exactement au routeur), 23 tests d'intégration en HTTP sur une vraie base PostgreSQL 16 créée à chaque exécution, et 2 tests dans le navigateur au format téléphone. Deux mutations volontaires, supprimer la contrainte de chevauchement et casser la séparation entre clients, ont chacune fait échouer la suite. Le test de bout en bout a trouvé un vrai bogue : le rafraîchissement de session partageait la limite stricte de la connexion, si bien que quelques rechargements bloquaient l'utilisateur ; il a désormais sa propre limite.",
      deployment:
        "S'exécute dans un conteneur en lecture seule, sans root. Un fichier Docker Compose local lance PostgreSQL et l'API sur 127.0.0.1. Le déploiement en production est décrit dans Shipyard. Non publié en ligne.",
      limitations: [
        "Les limites de débit sont par processus ; plusieurs répliques demanderaient un limiteur partagé.",
        "Pas encore d'e-mails : ni vérification d'adresse, ni réinitialisation de mot de passe, ni rappels.",
        "Une entreprise par base de données.",
      ],
      roadmap: [
        "Vérification d'e-mail, réinitialisation du mot de passe et rappels via une file d'attente.",
        "Temps tampon entre deux rendez-vous.",
        "Flux iCal par membre de l'équipe.",
      ],
      contribution: "Réalisé pour ce portfolio. Le code, les tests et la documentation sont dans `projects/slotbook`.",
      ledger: [
        ["Requêtes simultanées pour un créneau : exactement une réussit", L, "Test d'intégration, PostgreSQL 16"],
        ["Un client ne peut pas lire les réservations des autres", L, "Test d'intégration ; contrôle par mutation"],
        ["La réutilisation d'un jeton de rafraîchissement révoque la famille de sessions", L, "Test d'intégration"],
        ["Réserver et annuler sur téléphone sans erreur dans la console", L, "Test Playwright"],
        ["Lint, vérification des types, formatage", L, "ESLint, tsc --checkJs, Prettier"],
        ["Fonctionne sur AWS", L, "Non déployé"],
      ],
    },
    hostwatch: {
      title: "Hostwatch",
      summary:
        "Un moniteur auto-hébergé pour serveurs Linux : un agent lit les chiffres du noyau lui-même, un serveur conserve l'historique et évalue les règles d'alerte, et un tableau de bord se met à jour en direct via Server-Sent Events.",
      status: "Projet du portfolio",
      role: "Conception, développement et tests",
      problem:
        "Une petite équipe qui gère quelques serveurs veut savoir quand un disque se remplit, qu'un service est tombé ou qu'un hôte ne répond plus, sans exploiter toute une stack Prometheus et Grafana. Hostwatch est la plus petite chose qui le fait correctement : de vraies métriques, un historique, des alertes qui n'oscillent pas et une page toujours à jour.",
      users: ["Développeurs et administrateurs d'une poignée de serveurs Linux ou d'instances VPS."],
      features: [
        "Agent sans dépendance : CPU à partir des écarts de `/proc/stat`, mémoire via `MemAvailable`, charge, uptime, débit réseau, occupation de chaque vrai disque, état des unités systemd et, en option, santé des conteneurs Docker.",
        "Tampon hors ligne : jusqu'à 360 mesures sont mises en file pendant que le serveur est injoignable, puis livrées dans l'ordre.",
        "Mode simulateur pour les démonstrations, chaque mesure simulée étant signalée dans les données et à l'écran.",
        "Règles d'alerte avec durée (CPU au-dessus de 90 % pendant 5 minutes), règles immédiates pour les disques, hôtes muets, services en échec et conteneurs malades ; les alertes survivent aux redémarrages et se ferment d'elles-mêmes.",
        "Tableau de bord en direct avec reconnexion et repli automatique sur l'interrogation périodique ; de 1 à 48 heures d'historique échantillonné par hôte.",
      ],
      screenshots: [
        {
          alt: "Vue d'ensemble : deux alertes critiques sur des services en haut, puis trois cartes d'hôtes : build-vm (réel, Critique) et db-1 et web-1 (marqués Simulés, OK) avec des barres de CPU, mémoire et disque.",
          caption:
            "Vue d'ensemble : build-vm est la vraie machine de développement ; db-1 et web-1 sont des hôtes simulés, signalés comme tels.",
        },
        {
          alt: "Détail de l'hôte build-vm avec graphiques de CPU, mémoire, disque et réseau. Le graphique du disque passe d'environ 91 % à 31 %.",
          caption:
            "Le graphique du disque garde la trace d'une vraie correction : un disque image en lecture seule à 91 % était signalé jusqu'à ce que l'agent apprenne à ignorer les systèmes de fichiers en lecture seule.",
        },
      ],
      diagram: {
        title: "Architecture de Hostwatch",
        caption:
          "Le jeton d'un agent ne peut envoyer de données que pour son propre hôte. Le serveur n'a jamais besoin d'accéder aux hôtes qu'il surveille.",
      },
      decisions: [
        {
          title: "Lire le noyau, pas une bibliothèque",
          body: "L'usage CPU est la variation des jiffies occupés sur la variation des jiffies totaux entre deux lectures de `/proc/stat`, sans le temps invité déjà compté. La mémoire utilise `MemAvailable` plutôt que la mémoire libre, qui ferait paraître plein n'importe quel système Linux à cause du cache. Les systèmes de fichiers virtuels et en lecture seule sont ignorés.",
        },
        {
          title: "Des alertes qui n'oscillent ni ne se répètent",
          body: "Une règle à seuil ne se déclenche qu'après que la condition a duré le temps prévu : un pic de 20 secondes reste silencieux. Chaque couple règle, hôte et sujet forme une seule alerte : deux services tombés font deux alertes. Les alertes ouvertes sont enregistrées, donc un redémarrage du serveur ne les renvoie pas.",
        },
        {
          title: "En direct, avec une solution de repli",
          body: "Le tableau de bord s'abonne via Server-Sent Events : une longue réponse HTTP que les proxys comprennent, avec des commentaires de battement de cœur pour que les connexions inactives ne soient pas coupées. Après trois reconnexions échouées, la page interroge le serveur toutes les 10 secondes tout en continuant à réessayer le flux, et l'indique dans l'en-tête.",
        },
        {
          title: "Moindre privilège sur les hôtes surveillés",
          body: "L'agent tourne comme unité systemd avec un utilisateur dynamique sans privilège, un système de fichiers en lecture seule, aucune capacité et un plafond mémoire de 64 Mo. Il n'a jamais besoin du socket Docker ; l'état des conteneurs devrait passer par un proxy qui n'autorise qu'un seul point d'accès en lecture.",
        },
      ],
      testing:
        "11 tests Python pour l'agent (lecture de fichiers `/proc` de test, écarts de CPU, disques en lecture seule, bornes du simulateur, livraison ordonnée de l'arriéré après une coupure) et 16 tests Node pour le serveur (durée et clôture des alertes, comportement au redémarrage, échantillonnage, validation, authentification, liaison des jetons aux hôtes et flux en direct). Un test exécute le vrai agent et passe sa sortie au validateur du serveur, pour que les deux ne divergent pas. Le test d'échantillonnage a trouvé un vrai bogue : SQLite divisait les horodatages en nombres décimaux, donc l'historique n'était pas regroupé du tout.",
      deployment:
        "Vérifié de bout en bout sur une VM Linux : un agent qui lit la vraie machine et deux agents simulés, avec des alertes qui se déclenchent et se ferment et le tableau de bord à jour dans un navigateur. Images Docker et unité systemd durcie incluses. Non publié en ligne.",
      limitations: [
        "`node:sqlite` est encore marqué expérimental dans Node 22.",
        "Un seul mot de passe pour le tableau de bord ; pas de comptes utilisateurs.",
        "CPU de l'hôte entier seulement ; pas encore de consommation par conteneur.",
      ],
      roadmap: [
        "CPU et mémoire par conteneur à partir des cgroups.",
        "Mise en sourdine pendant la maintenance.",
        "Un point d'accès Prometheus pour alimenter une stack existante.",
      ],
      contribution: "Réalisé pour ce portfolio. Le code, les tests et la documentation sont dans `projects/hostwatch`.",
      ledger: [
        [
          "Vraies métriques collectées sur une VM Linux et affichées en direct",
          L,
          "Exécuté sur la VM de développement, 13 oct. 2026",
        ],
        [
          "Les alertes se déclenchent après leur durée et se ferment",
          L,
          "Tests unitaires ; observé lors de l'exécution réelle",
        ],
        [
          "Le flux se reconnecte ; repli sur l'interrogation",
          L,
          "Code ; flux couvert par un test d'intégration, repli non testé dans le navigateur",
        ],
        ["La sortie de l'agent est acceptée par le serveur", L, "Test de contrat entre langages"],
        ["Les hôtes simulés sont signalés", L, "Champ de données et étiquette dans l'interface"],
      ],
    },
    prontix: {
      title: "Prontix",
      summary:
        "Site et espace client d'un service de logiciels, d'IA et d'automatisation pour les petites entreprises italiennes, avec connexion, envoi de documents et questions payées en crédits sur les documents du client.",
      status: "Site en ligne",
      role: "Développeur : site, espace client, backend Supabase",
      problem:
        "Les petites entreprises des Marches ont souvent besoin d'un site, d'un système de réservation ou d'un assistant IA, mais ne savent pas évaluer les offres techniques. Prontix présente ces services en italien simple, recueille les demandes et les prises de rendez-vous téléphoniques, et offre aux clients un espace pour essayer l'IA sur leurs propres documents.",
      users: [
        "Gérants de boutiques, de restaurants et de cabinets qui cherchent un logiciel ou une automatisation.",
        "Clients existants qui utilisent l'espace client pour envoyer des documents et poser des questions dessus.",
      ],
      features: [
        "Pages de services, de secteurs et de tarifs avec un formulaire de prise de rendez-vous et un formulaire de demande de projet.",
        "Connexion avec Google ou par e-mail et mot de passe, et un espace client.",
        "Envoi de documents (texte, Markdown, CSV, JSON jusqu'à 180 Ko chacun) et réponses tirées de ces documents, un crédit par question.",
        "Thèmes clair et sombre et une démonstration d'assistant IA avec des données inventées clairement signalées.",
      ],
      diagram: {
        title: "Architecture de Prontix",
        caption:
          "Les questions sur les documents exigent un utilisateur connecté et consomment un crédit dans la base avant l'appel au modèle.",
      },
      decisions: [
        {
          title: "Les crédits sont débités en base, avant l'appel au modèle",
          body: "En mode `rag`, la fonction retrouve l'utilisateur à partir de son jeton et appelle une fonction `use_credit`. OpenAI n'est appelé que si celle-ci réussit : un client ne peut pas obtenir de réponses au-delà de son solde en réessayant.",
        },
        {
          title: "Le choix du modèle est de la configuration, pas du code",
          body: "Le nom du modèle est lu dans un document de réglages d'administration, avec une valeur par défaut d'environnement : on peut le changer sans redéployer.",
        },
      ],
      review: {
        public: [
          "La page en ligne affiche un compte à rebours sans chiffre et un calculateur de coûts qui renvoie des zéros ; le lien Admin se trouve dans le pied de page public.",
        ],
      },
      testing:
        "Aucun test automatisé n'a été trouvé. La revue s'est limitée au site en ligne et au projet Supabase (en lecture seule).",
      deployment:
        "Site statique sur Netlify ; projet Supabase `fixflow` avec 4 tables et 6 edge functions (IA, notifications, traduction, e-mails d'authentification).",
      limitations: [
        "Sans le code du frontend, la structure des pages et la logique côté client n'ont pas pu être examinées.",
      ],
      roadmap: [
        "Tests automatisés et une chaîne CI pour le site et les edge functions.",
        "Corriger le compte à rebours et le calculateur ; retirer l'accès administrateur du pied de page public.",
      ],
      contribution:
        "Ahmad a réalisé le site et le backend Supabase ; les deux se trouvent dans son équipe Netlify et son organisation Supabase.",
      ledger: [
        ["Pages, formulaires, modes de connexion, limites d'envoi", L, "prontix-a.netlify.app"],
        ["Mode RAG payé en crédits, modèle lu dans les réglages", L, "Edge function ai"],
        ["Tables et edge functions", L, "Projet Supabase fixflow"],
        [
          "Lien entre Prontix et le projet fixflow",
          L,
          "Fonctionnalités correspondantes ; aucune configuration de déploiement ne les relie",
        ],
      ],
    },
    shipyard: {
      title: "Shipyard",
      summary:
        "La mise en production de Slotbook et Hostwatch sur un seul hôte AWS EC2 : Docker Compose derrière Caddy avec HTTPS automatique, sauvegardes vérifiées, déploiements contrôlés avec retour arrière automatique, et une chaîne CI/CD avec analyses et validation manuelle.",
      status: "Projet du portfolio",
      role: "Conception, scripts, pipelines et documentation",
      problem:
        "Deux applications qui fonctionnent ne sont que la moitié du travail. Il faut le TLS, des secrets hors des fichiers d'environnement, des sauvegardes que quelqu'un a vraiment restaurées, un déploiement qui ne peut pas laisser le site à moitié mis à jour, et une chaîne qui arrête une image vulnérable avant sa mise en ligne. Shipyard est cette couche, dimensionnée pour un seul serveur.",
      users: ["La personne d'astreinte pour un petit produit qui tourne sur un seul serveur."],
      features: [
        "Fichier Compose de production : seul Caddy publie des ports ; PostgreSQL est sur un réseau interne sans sortie vers internet ; conteneurs en lecture seule sans aucune capacité, avec limites de mémoire, contrôles de santé et rotation des journaux.",
        "Secrets en fichiers aux droits 600, montés comme secrets Docker ; les deux applications lisent des variables `NAME_FILE`.",
        "`deploy.sh` : sauvegarde vérifiée, récupération de l'image, migration, démarrage, contrôle de santé, retour arrière automatique si la nouvelle version n'est pas saine en 90 secondes.",
        "`backup.sh` et `restore.sh` : archives `pg_dump` vérifiées avec sommes de contrôle et rétention ; la restauration passe par une base temporaire et conserve celle qu'elle remplace.",
        "Préparation d'un hôte Ubuntu 24.04 : Docker depuis le dépôt signé, clés SSH uniquement, pare-feu, mises à jour de sécurité automatiques.",
        "CI : tests, ShellCheck, actionlint, gitleaks, analyses Trivy des images et des Dockerfile. Release : images avec SBOM et provenance de build. Déploiement : attend la validation d'un relecteur.",
      ],
      diagram: {
        title: "Déploiement avec Shipyard",
        caption:
          "Tout ce qui est à droite tourne sur une seule instance EC2. Seul Caddy est joignable depuis internet.",
      },
      decisions: [
        {
          title: "Un retour arrière sûr grâce à des migrations disciplinées",
          body: "Le retour arrière ne fait que relancer l'image précédente ; la base n'est pas touchée. C'est sûr parce que les migrations suivent le principe expand/contract : une version ajoute avant de retirer, et ne retire que ce que la version précédente ne lit plus. Le retour arrière des données reste une restauration distincte et délibérée, qui refuse de s'exécuter sans `--confirm`.",
        },
        {
          title: "Une sauvegarde n'en est une qu'une fois relue",
          body: "Chaque dump est listé avec `pg_restore --list` avant d'être conservé, et sa somme de contrôle est calculée. Les restaurations n'écrivent jamais directement sur la base en service : elles remplissent une base temporaire, échangent les noms et conservent l'ancienne.",
        },
        {
          title: "Tester les scripts, pas seulement les applications",
          body: "Les scripts de déploiement ne sont en général pas testés jusqu'à la nuit où l'on en a besoin. Ici, un faux `docker` permet à 19 tests de faire échouer la récupération d'image, la migration, la sauvegarde ou le contrôle de santé, et de vérifier que la version en service n'est jamais laissée en panne.",
        },
        {
          title: "Pas de Terraform tant qu'on ne peut pas planifier",
          body: "L'infrastructure se résume à une instance, un groupe de sécurité et une IP Elastic, documentés pas à pas. Terraform est l'étape suivante, mais l'écrire sans lancer `plan` sur un vrai compte reviendrait à affirmer plus que ce que le projet peut démontrer.",
        },
      ],
      testing:
        "19 tests de scripts avec une fausse CLI Docker (ordre du déploiement, retour arrière automatique, échec à chaque étape, validation des tags, garde-fous de la restauration, verrou). Le fichier Compose de production est résolu avec `docker compose config`, et le modèle obtenu a été vérifié : seul Caddy publie des ports, PostgreSQL est uniquement interne, les deux conteneurs applicatifs sont en lecture seule. Tous les fichiers YAML des workflows sont valides.",
      deployment:
        "Non déployé : aucune ressource AWS n'a été créée et aucun démon Docker n'était disponible pendant la réalisation. ShellCheck, actionlint, la validation du Caddyfile et les workflows eux-mêmes s'exécutent en CI, pas dans l'environnement de développement. Le README liste précisément ce qui a été vérifié et ce qui ne l'a pas été.",
      limitations: [
        "Un seul hôte, pas de haute disponibilité.",
        "Sauvegardes logiques quotidiennes : jusqu'à 24 heures de données en jeu.",
        "Les journaux restent sur l'hôte.",
      ],
      roadmap: [
        "Terraform avec `plan` en CI.",
        "Archivage WAL pour la restauration à un instant précis.",
        "Journaux vers CloudWatch avec alertes sur le taux d'erreurs.",
        "Déploiements blue/green derrière Caddy.",
      ],
      contribution:
        "Réalisé pour ce portfolio. Tous les fichiers sont dans `projects/shipyard` et `.github/workflows`.",
      ledger: [
        [
          "Logique de déploiement, retour arrière, sauvegarde et restauration",
          L,
          "19 tests avec une fausse CLI Docker",
        ],
        ["Exposition réseau : seul Caddy publie des ports", L, "docker compose config résolu"],
        ["Les workflows tournent sur GitHub Actions", L, "Non exécutés : dépôt non publié"],
        ["Fonctionne sur EC2 avec de vrais certificats", L, "Non déployé"],
      ],
    },
    unibridge: {
      title: "UniBridge",
      summary:
        "Un assistant multilingue pour les étudiants internationaux en Italie : il répond dans la langue de la question à partir des documents officiels italiens (appel ERDIS pour la bourse, règles de l'Université de Camerino, circulaires ministérielles), cite chaque phrase et dit quand il ne sait pas.",
      status: "Projet de master",
      role: "Seul auteur : idée, corpus, évaluation, modèle de la procédure, rapport",
      problem:
        "Les étudiants internationaux doivent suivre des règles écrites uniquement en italien : l'appel ERDIS Marche pour la bourse, le guide et les règlements de l'université, la circulaire ministérielle sur les étudiants étrangers. Une mauvaise lecture peut coûter une bourse ou un titre de séjour. La recherche par mots-clés ne les aide pas : sur les questions de test en arabe, BM25 sur les documents italiens n'a trouvé aucun passage pertinent.",
      users: [
        "Les étudiants internationaux de l'Université de Camerino qui posent leurs questions dans leur langue.",
        "Le personnel des services bourses, étudiants et relations internationales, qui voit ses notes internes et reçoit des e-mails déjà vérifiés au lieu de questions répétées.",
      ],
      features: [
        "Questions en 17 langues ; réponses dans la langue de la question avec une citation par phrase et l'original italien à côté.",
        "Recherche hybride (BM25 et embeddings multilingues), traduction de la question en italien et fusion des classements.",
        "Un vérificateur qui supprime toute phrase sans citation valide qui la soutienne ; les questions hors sujet reçoivent « je ne sais pas ».",
        "Quand les documents ne suffisent pas, un e-mail formel en italien rédigé pour le bon service, jamais envoyé automatiquement.",
        "Un guide de la bourse fondé sur un modèle BPMN de l'appel : règles d'éligibilité fixes (crédits, ISEE, ISPE, échéances), chacune avec son article, une checklist personnelle et un calendrier .ics. Aucun LLM.",
        "Des rôles (visiteur, étudiant, personnel des services) appliqués dans la recherche, pour que les notes réservées n'atteignent jamais le mauvais utilisateur.",
      ],
      diagram: {
        title: "Architecture d'UniBridge : démo, API, recherche, stockage et modèle optionnel",
        caption:
          "Tout tourne sur une seule machine, avec Docker pour Qdrant. Sans modèle, les réponses sont extractives : des phrases italiennes copiées des documents.",
      },
      decisions: [
        {
          title: "Traduire la question, pas les documents",
          body: "Le corpus reste en italien, donc chaque citation renvoie au texte officiel. La question est traduite en italien et les deux classements sont fusionnés : nDCG@10 est passé de 0,41 à 0,51 sur les 102 questions de test figées (p = 0,0012), et de 0,36 à 0,48 sur 616 questions dans 14 autres langues.",
        },
        {
          title: "Chaque phrase doit mériter sa citation",
          body: "Un vérificateur retire les phrases dont la citation manque ou ne les soutient pas. La précision des citations est passée de 0,41 (extractif) à 0,78 avec le modèle, et chaque question hors sujet du jeu de test a reçu « je ne sais pas ».",
        },
        {
          title: "La procédure de bourse est un modèle vérifié, pas un prompt",
          body: "L'appel ERDIS est modélisé en BPMN et vérifié comme workflow net sound (vérification propre de l'espace d'états et WOFLAN de pm4py). L'éligibilité vient de règles fixes avec leur numéro d'article, donc le guide n'improvise jamais ; 15 scénarios de test sur 15 sont corrects.",
        },
      ],
      testing:
        "126 tests `pytest` passent. La recherche et les réponses sont mesurées sur des jeux de test figés avant tout réglage : 102 questions (42 en italien tirées des FAQ officielles, 30 en anglais, 30 en arabe) et 616 autres en 14 langues. La langue de la question est détectée correctement dans 99,8 % des cas.",
      deployment:
        "Tourne en local : Qdrant dans Docker, l'API avec uvicorn et la démo Streamlit. Avec gpt-4o-mini, une réponse vérifiée coûte environ 0,0003 USD ; toute l'évaluation a coûté 0,40 USD.",
      limitations: [
        "Un prototype de cours, pas encore utilisé par de vrais étudiants.",
        "Le corpus couvre Camerino et ERDIS Marche ; d'autres universités demandent leurs propres documents.",
        "Six notes réservées sont synthétiques et signalées comme telles.",
      ],
      roadmap: [
        "Génération des réponses avec un modèle local (GLM-4.7-Flash dans LM Studio) sur GPU, pour qu'aucune question ne quitte la machine.",
        "Partager une démo en ligne avec un petit groupe d'étudiants et mesurer de vraies questions.",
      ],
      contribution:
        "Projet individuel pour Complex Systems Design (Prof. Flavio Corradini). Ahmad a choisi le problème, constitué le corpus, écrit les jeux de test, modélisé la procédure et rédigé le rapport ; l'implémentation a été assistée par l'IA et est couverte par les tests ci-dessus.",
      ledger: [
        [
          "17 langues, citations, vérificateur, e-mail au service, guide de bourse, rôles",
          L,
          "README et src/ du dépôt, 18 nov. 2026",
        ],
        ["Résultats de recherche, de citations et de langues", L, "Résultats dans eval/ du dépôt"],
        ["126 tests passent", L, "README, exécution de pytest enregistrée par l'auteur"],
        ["Modèle local dans LM Studio", L, "En cours, pas encore dans le dépôt"],
      ],
    },
    "p14-knowledge-search": {
      title: "P14 · Intelligent Search Across Organizational Knowledge",
      summary:
        "Un service de recherche local sur les documents d'une organisation qui trouve les passages par le sens et par mot-clé, ne montre à chaque utilisateur que ce qu'il peut voir et cite document, version, section et page pour chaque résultat. UniBridge est construit dessus.",
      status: "Projet de master",
      role: "Seul auteur : conception, évaluation et rapport",
      problem:
        "Les gens cherchent avec des mots courants, les documents officiels utilisent un langage juridique, et la recherche par mots-clés rate la réponse. Le cadre AI Puzzle du cours décrit 26 projets d'IA connectables ; P14 est le pivot qui indexe les documents pour certains et répond aux recherches des autres.",
      users: [
        "Le personnel d'un organisme public fictif, Ente Demo : 32 actes officiels italiens réels et 25 documents internes synthétiques, signalés comme tels.",
        "D'autres composants de l'AI Puzzle (deux implémentés comme clients fictifs fonctionnels) qui appellent l'API de recherche.",
      ],
      features: [
        "Recherche hybride : BM25 et embeddings multilingues fusionnés par reciprocal rank fusion.",
        "Filtre de droits dans les deux moteurs de recherche, pas après.",
        "Source exacte pour chaque passage : document, version, section, page et positions des caractères.",
        "« insufficient_evidence » au lieu d'une supposition quand les preuves sont faibles.",
        "Analyse sûre des PDF, DOCX, HTML et TXT (limites de taille, macros, XXE, bombes zip, PDF chiffrés).",
      ],
      decisions: [
        {
          title: "Mesurer avant de régler",
          body: "Le jeu de test a été figé avant tout réglage. La recherche hybride a atteint nDCG@10 0,60 contre 0,45 pour la recherche par mots-clés (p = 0,0001) ; sur les questions reformulées, 0,47 contre 0,16.",
        },
        {
          title: "Annoncer l'objectif manqué",
          body: "L'objectif du projet, la bonne source dans les 3 premiers résultats pour au moins 80 % des questions, n'a pas été atteint (76,7 %). Le rapport en analyse les causes au lieu de déplacer l'objectif.",
        },
      ],
      testing:
        "Aucune fuite de droits sur 18 576 contrôles d'accès ; temps de réponse médian d'environ 47 ms sur un portable. Tests unitaires et d'API avec `pytest`.",
      deployment: "Un service FastAPI, un conteneur Qdrant et un fichier SQLite, tout en local ; aucun service payant.",
      limitations: [
        "Pas mesuré avec de vrais utilisateurs ni avec des évaluations humaines de la qualité des sources.",
        "Pas encore de reranker cross-encoder ni de fournisseur d'identité.",
      ],
      roadmap: ["Réutilisé comme moteur de recherche d'UniBridge."],
      contribution:
        "Projet individuel pour Complex Systems Design (Prof. Flavio Corradini) ; implémentation assistée par l'IA.",
      ledger: [
        ["Recherche hybride, filtre de droits, citations, analyse sûre", L, "README et src/ du dépôt"],
        ["Résultats nDCG, contrôles de fuites et latence", L, "Rapport et eval/ du dépôt"],
      ],
    },
    "agent-based-models": {
      title: "Modèles multi-agents avec Mesa",
      summary:
        "Deux projets de groupe pour Agent-Based Adaptive Modelling : le microenvironnement tumeur–système immunitaire, et un incendie dans un laboratoire universitaire où détecteurs, répartiteur, intervenants et occupants agissent selon ce qu'ils voient et des messages radio qui peuvent arriver en retard ou se perdre.",
      status: "Projets de master",
      role: "Membre du groupe (trois étudiants)",
      problem:
        "Qui doit coordonner une urgence en laboratoire, et que se passe-t-il quand les messages se perdent ou que l'alarme est en retard ? Le second devoir y répond avec un modèle et des expériences appariées ; le premier modélise l'interaction entre cellules immunitaires et tumeur dans leur microenvironnement.",
      users: ["Les enseignants du cours et les étudiants qui étudient la coordination multi-agents."],
      features: [
        "Incendie en laboratoire : un étage de 40 × 20 avec quatre laboratoires, champs de feu et de fumée, chemins BFS et sorties.",
        "Des détecteurs qui manquent 10 % des mesures, un répartiteur, des intervenants aux extincteurs limités et des occupants qui se suivent et font la queue aux portes.",
        "Des messages radio avec retard et pertes, et une carte de croyances propre à chaque intervenant.",
        "Un simulateur dans le navigateur sur localhost où toutes les règles tournent en Python.",
        "Modèle tumeur–système immunitaire : un ABM du microenvironnement tumoral avec simulation dans le navigateur, présenté en classe en anglais.",
      ],
      decisions: [
        {
          title: "Des expériences appariées, pas des exécutions isolées",
          body: "Chaque condition tourne 30 fois sur les mêmes graines, donc toutes affrontent les mêmes incendies et les mêmes personnes, et les écarts sont testés avec le test de Wilcoxon apparié, corrigé par Holm. Avec un incendie, le répartiteur a réduit les cellules brûlées de 67,4 à 8,4 (p < 0,001).",
        },
        {
          title: "Un modèle assez simple pour être expliqué",
          body: "Le groupe a retiré la partie apprentissage et un protocole de négociation, et n'a comparé que l'absence de communication et un répartiteur central, pour que chaque résultat se rattache à une règle.",
        },
      ],
      testing: "15 tests unitaires pour le modèle du laboratoire (`python -m unittest`).",
      deployment:
        "Tourne en local : `run_gui.py` sert le simulateur sur localhost ; les expériences écrivent des tableaux CSV et des graphiques.",
      limitations: ["Un modèle pédagogique aux paramètres inventés, pas un outil de sécurité validé."],
      roadmap: ["Ajouter le lien du dépôt tumeur–système immunitaire quand il sera public."],
      contribution:
        "Travail de groupe avec Naol Berhanu et Alessandro Ciccotti ; le dépôt du laboratoire est sur le compte GitHub d'Ahmad.",
      ledger: [
        ["Modèle d'incendie, expériences et résultats", L, "README, code et results/ de lab-incident-abm"],
        ["Modèle tumeur–système immunitaire", L, "Dépôt non public"],
      ],
    },
    "filiera-agricola": {
      title: "Filiera Agricola",
      summary:
        "Le backend d'une plateforme pour la filière agricole locale : producteurs, transformateurs, curateurs et distributeurs publient produits, certificats, paniers et événements, et les acheteurs commandent via une API REST documentée avec Swagger.",
      status: "Projet de licence",
      role: "Coauteur (deux étudiants) : modèle UML, gestion des exceptions et de la sécurité, backend",
      problem:
        "Les produits agricoles locaux perdent de la valeur quand l'acheteur ne voit pas d'où ils viennent. Le cours de génie logiciel demandait une plateforme qui trace production, transformation et vente, et aide à organiser des événements locaux comme les foires et les visites de fermes.",
      users: [
        "Sept rôles : acheteur, producteur, transformateur, curateur, animateur, distributeur de produits typiques et gestionnaire de la plateforme.",
      ],
      features: [
        "52 endpoints REST répartis sur 14 contrôleurs : entreprises, produits, transformations, certificats, paniers, annonces de la place de marché, commandes, événements et billets.",
        "Connexion avec JWT et droits par rôle.",
        "Des certificats émis avec des règles différentes pour producteurs, transformateurs et curateurs.",
        "Swagger UI et console H2 sur localhost, plus une collection Postman prête à l'emploi.",
      ],
      decisions: [
        {
          title: "Des design patterns là où le domaine varie",
          body: "Builder pour les différents types d'utilisateurs, Strategy avec une Factory pour les règles de certificat selon le certificateur, Repository pour la persistance et des DTO avec mappers à la frontière de l'API, dans une architecture en couches contrôleur, service et repository.",
        },
        {
          title: "D'abord le modèle",
          body: "Les cas d'utilisation et le diagramme de classes du domaine ont été dessinés dans Visual Paradigm avant le code et conservés dans le dépôt.",
        },
      ],
      testing: "Testé à la main avec Swagger UI et la collection Postman ; un test automatisé.",
      deployment: "Tourne en local avec Gradle sur le port 8080 et une base H2 en mémoire.",
      limitations: ["Peu de tests automatisés.", "Base en mémoire : les données sont perdues au redémarrage."],
      roadmap: ["Des tests d'intégration par contrôleur et un profil PostgreSQL."],
      contribution:
        "Projet à deux avec Basil Elsaid, hébergé sur son compte ; les commits d'Ahmad portent sur le modèle UML et la gestion des exceptions et de la sécurité de l'API.",
      ledger: [
        ["Endpoints, rôles, patterns et technologies", L, "Code et README du dépôt, 18 nov. 2026"],
        ["Part d'Ahmad", L, "Historique des commits"],
      ],
    },
    stepvia: {
      title: "Stepvia International Education",
      summary:
        "Un site multilingue pour une agence qui aide des étudiants libanais à s'inscrire dans les universités italiennes, du choix de la formation à l'arrivée avec le visa.",
      status: "Site en ligne",
      role: "Développeur du site et de l'assistant",
      problem:
        "Les familles libanaises qui envisagent des études en Italie font face à un parcours inconnu : choix de l'université, candidatures, légalisation des documents, visa étudiant et titre de séjour. L'agence avait besoin d'un seul endroit pour expliquer les étapes, présenter ses formules et recueillir les demandes dans les langues de ses clients.",
      users: ["Futurs étudiants et leurs familles au Liban et dans les pays voisins."],
      features: [
        "Versions anglaise, française et arabe.",
        "Les six étapes du parcours, de la découverte à l'arrivée.",
        "Recherche d'universités par ville et langue d'enseignement.",
        "Trois formules de services avec ce qu'elles incluent et excluent.",
        "Un formulaire d'orientation gratuite avec un champ caché anti-spam, un contact WhatsApp et une connexion séparée pour les étudiants.",
        "Un assistant IA (« Ask Stepvia ») pour les questions sur les études en Italie, avec passage à l'équipe.",
      ],
      testing: "Le code source n'était pas disponible ; le contenu a été vérifié sur le site en ligne.",
      deployment: "Hébergé sur Netlify.",
      review: {
        public: [
          "Le délai du titre de séjour apparaît à la fois comme 8 jours et 8 jours ouvrés, et la page déclare l'anglais britannique comme langue.",
        ],
      },
      limitations: [
        "Le backend, le stockage des données et le fonctionnement de l'assistant n'ont pas pu être vérifiés.",
      ],
      roadmap: ["Partager le dépôt pour pouvoir examiner et documenter l'application étudiante et l'assistant."],
      contribution: "Le pied de page désigne Ahmad Kassar comme auteur du site.",
      ledger: [
        ["Langues, parcours, recherche, formules, formulaire, connexion, panneau assistant", L, "step-via.netlify.app"],
        ["Fonctionnement du backend et de l'assistant", L, "Code non disponible"],
      ],
    },
    "kassar-house-server": {
      title: "kassar-house-server",
      summary:
        "Des outils pour un serveur domestique auto-hébergé : des sauvegardes dédupliquées et vérifiables avec rétention et restauration sûre, des contrôles de santé qui n'alertent que lorsque quelque chose change, et des services accessibles uniquement depuis le réseau de la maison derrière un seul proxy HTTPS.",
      status: "Open source",
      role: "Conception, développement, tests et documentation",
      problem:
        "Un serveur à la maison se monte vite et se perd tout aussi vite : un disque en panne emporte mots de passe, photos et fichiers synchronisés, et personne ne remarque un disque plein ou un conteneur arrêté avant que quelque chose casse. Ce projet est la partie qui le rend fiable : des sauvegardes contrôlées et réellement restaurables, des alertes quand un état change, et des services accessibles depuis la maison mais pas depuis internet.",
      users: [
        "Toute personne qui fait tourner quelques services auto-hébergés sur une machine Debian, Ubuntu ou Raspberry Pi chez elle.",
      ],
      features: [
        "`khs backup` : des instantanés adressés par contenu sur un second disque. Les blocs portent le nom de leur SHA-256, sont stockés une seule fois et compressés quand c'est utile ; les fichiers inchangés ne sont même pas relus.",
        "`khs restore` : restaure contenu, droits, dates, propriétaires et liens symboliques, refuse les chemins ou les liens placés qui mènent hors de la cible, et garde les fichiers existants sauf demande d'écrasement.",
        "`khs check --read-data` : recalcule le hash de chaque bloc et indique quels instantanés sont touchés par un bloc manquant ou abîmé.",
        "Rétention par derniers, jour, semaine ISO, mois et année, en heure locale, avec un nettoyage qui ne supprime jamais un bloc utilisé par un instantané conservé.",
        "`khs health` : contrôles HTTP, TCP, disque, systemd, température, mémoire et âge de la dernière sauvegarde ; notifications ntfy ou webhook uniquement quand un contrôle change d'état.",
        "Caddy avec sa propre autorité de certification devant Vaultwarden, Jellyfin et Syncthing, qui ne répond qu'aux adresses privées ; ports liés à l'adresse du réseau local.",
      ],
      diagram: {
        title: "kassar-house-server : services et sauvegardes",
        caption:
          "Le service de sauvegarde peut tout lire mais n'écrire que sur le disque de sauvegarde ; le minuteur des contrôles (non dessiné) vérifie les services, les disques et l'âge de la dernière sauvegarde.",
      },
      decisions: [
        {
          title: "Un instantané n'existe que lorsque toutes ses données existent",
          body: "Blocs et manifestes sont écrits dans un fichier temporaire puis renommés, et le manifeste en dernier. Une sauvegarde interrompue ne laisse donc aucun instantané, seulement des blocs non référencés que `prune` supprime. Un `flock` empêche une sauvegarde et un nettoyage de tourner en même temps.",
        },
        {
          title: "La restauration, opération la plus risquée",
          body: "Un manifeste peut être abîmé ou fabriqué, et la cible peut déjà contenir des liens symboliques. Les chemins avec `..` ou un `/` initial sont refusés, les dossiers sont créés un composant à la fois en refusant les liens, les fichiers sont ouverts avec `O_NOFOLLOW` et les liens créés en dernier. En root, les propriétaires sont restaurés, car Syncthing ou Jellyfin cessent de fonctionner si leurs données reviennent à root.",
        },
        {
          title: "Moindre privilège, vérifié",
          body: "L'unité nocturne ne garde que `CAP_DAC_READ_SEARCH` et ne peut écrire que sur le disque de sauvegarde. Tester la sauvegarde avec exactement ces capacités a révélé un vrai bug : ouvrir un fichier avec `O_NOATIME` exige d'en être propriétaire ou `CAP_FOWNER`, donc chaque fichier d'un autre utilisateur était ignoré. Un test de régression lance maintenant la sauvegarde via `setpriv` avec les capacités de l'unité.",
        },
        {
          title: "Docker contourne le pare-feu",
          body: "Les ports publiés par les conteneurs passent avant les règles d'ufw, donc le pare-feu seul ne les garde pas privés. La pile lie chaque port publié à l'adresse locale du serveur, Caddy répond 403 aux clients non privés, et l'accès depuis l'extérieur passe par un VPN plutôt que par l'ouverture de ports sur la box.",
        },
      ],
      testing:
        "56 tests, bibliothèque standard uniquement : allers-retours comparant hash, droits, dates, propriétaires et liens ; déduplication et détection des modifications (y compris une modification qui remet l'ancienne date) ; sauvegardes interrompues ; blocs manquants et corrompus ; attaques contre la restauration ; rétention par jour, semaine ISO, mois et année ; contrôles face à un vrai serveur HTTP local et à des sockets ; notifications seulement aux changements d'état ; et le script d'installation contre une racine temporaire avec les commandes enregistrées. Chaque protection a été vérifiée par mutation : la désactiver fait échouer un test. Mesuré sur la VM de développement : 49 Mio en 1 250 fichiers sauvegardés en 2,9 s (16,6 Mio stockés), 0,12 s pour une seconde sauvegarde sans changement, restauration identique octet par octet.",
      deployment:
        "`provision/setup.sh` installe `khs`, sa configuration et deux minuteurs systemd isolés ; `--harden` ajoute ufw limité au réseau local, SSH par clé uniquement (ignoré si aucune clé n'est installée, annulé si `sshd -t` le refuse) et les mises à jour de sécurité automatiques. La pile Compose et les unités sont validées statiquement ; la CI télécharge aussi chaque image épinglée et valide le Caddyfile. Pas encore exécuté de bout en bout sur un vrai serveur domestique.",
      limitations: [
        "Les sauvegardes ne sont pas chiffrées : le dépôt doit être sur un disque chiffré s'il peut quitter la maison.",
        "Blocs de taille fixe : insérer des données au milieu d'un gros fichier oblige à restocker la suite.",
        "Pas encore de copie hors site.",
        "Les conteneurs et les minuteurs ont été validés mais pas exécutés sur du vrai matériel.",
      ],
      roadmap: [
        "Copie hors site vers un remote rclone, avec chiffrement.",
        "Découpage défini par le contenu.",
        "Exercices de restauration planifiés.",
      ],
      contribution: "Conçu et réalisé pour ce portfolio, dans un dépôt dédié.",
      ledger: [
        [
          "Sauvegarde, déduplication, restauration et vérification",
          L,
          "56 tests ; exécution mesurée sur la VM de développement",
        ],
        ["Sauvegarde avec les capacités de l'unité systemd", L, "Test de régression avec setpriv"],
        ["Script d'installation : idempotent, essai à blanc, garde-fou SSH", L, "Tests contre une racine temporaire"],
        ["Pile Compose, Caddyfile, unités systemd", L, "Validés statiquement ; pas exécutés sur un serveur domestique"],
      ],
    },
    jtime: {
      title: "JTime",
      summary:
        "Une application de bureau JavaFX pour planifier des projets et mesurer combien de temps prennent vraiment les tâches, avec des rapports hebdomadaires et mensuels et un export CSV. Un projet universitaire que j'ai ensuite renforcé avec des tests, de la CI et des corrections pour la sûreté des données.",
      status: "Open source",
      role: "Développeur : application d'origine, puis corrections, fonctionnalités et tests",
      problem:
        "Une estimation n'est utile que si on la compare à ce qui s'est réellement passé. JTime garde au même endroit les projets, les tâches avec une estimation, un planning sur le calendrier et le temps réellement passé, pour que l'écart soit visible par projet et par semaine.",
      users: ["Étudiants et indépendants qui planifient leur propre travail."],
      features: [
        "Des projets qui ne se ferment que lorsque toutes les tâches sont terminées, et qui n'acceptent ensuite plus de nouvelles tâches.",
        "Des tâches avec une estimation ; en terminer une enregistre le temps réel et la date.",
        "Un planning sur le calendrier sans doublons ; les tâches terminées ne peuvent pas être planifiées.",
        "Rapports par projet (estimation, temps réel, écart) et rapport de temps pour n'importe quelle période, avec les raccourcis cette semaine et ce mois-ci.",
        "Export en texte, ou de toutes les tâches en CSV que les tableurs ouvrent sans risque.",
      ],
      decisions: [
        {
          title: "Lire le code avant d'ajouter",
          body: "Une relecture de la version d'origine a trouvé des bugs qui faisaient perdre des données : les changements de planning n'étaient enregistrés que si autre chose déclenchait une sauvegarde, une archive illisible était remplacée en silence par une archive vide puis écrasée, les durées négatives de plus d'une heure perdaient leurs heures dans les rapports, et supprimer une tâche la laissait dans le calendrier. Chacun a maintenant un test de régression.",
        },
        {
          title: "Enregistrer et charger en sécurité",
          body: "L'archive est écrite dans un fichier temporaire puis déplacée à sa place, donc un plantage ne peut pas la corrompre. Le chargement passe par un `ObjectInputFilter` qui n'accepte que les classes de l'application et les quelques types du JDK qu'elles contiennent. Un fichier illisible est mis de côté et signalé, jamais écrasé.",
        },
        {
          title: "Compatible avec les données existantes",
          body: "La date de fin est un nouveau champ qui peut être vide, donc les archives enregistrées par la version 1.0 s'ouvrent toujours ; les tâches terminées avant ce changement sont comptées à part dans les rapports de temps au lieu de disparaître.",
        },
      ],
      testing:
        "20 tests JUnit 5 sur le modèle, les contrôleurs, les services et la persistance, avec le même câblage que l'interface, une archive temporaire et une horloge fixe. Réintroduire chaque bug corrigé fait échouer un test. Maven Central n'était pas accessible depuis l'environnement où les corrections ont été écrites : les tests y ont tourné avec un substitut minimal de l'API JUnit, et l'écran modifié a été vérifié au niveau des types contre des stubs des classes JavaFX qu'il utilise. GitHub Actions lance la compilation complète avec les vrais JUnit et JavaFX.",
      deployment:
        "Application de bureau : `./gradlew run` avec le JDK 21. Les données restent dans un fichier local du dossier de l'utilisateur.",
      limitations: [
        "Un seul utilisateur, stockage local uniquement.",
        "L'interface est en italien et n'a pas de tests automatisés d'interface.",
        "Pas de chronomètre : le temps réel est saisi en terminant une tâche.",
      ],
      roadmap: [
        "Chronomètre démarrer/arrêter.",
        "Stockage SQLite avec import depuis l'archive actuelle.",
        "Interface en anglais.",
      ],
      contribution:
        "Application d'origine écrite par Ahmad pour un cours de l'Université de Camerino ; les corrections, fonctionnalités, tests et la CI de la version 1.1 sont dans l'historique du dépôt.",
      ledger: [
        ["Corrections, rapports de temps, export CSV", L, "20 tests ; les anciennes archives s'ouvrent"],
        [
          "Compilation complète avec JavaFX en CI",
          L,
          "Workflow ajouté ; résultat non vérifié depuis l'environnement de développement",
        ],
        ["Modifications de l'interface", L, "Vérifiées au niveau des types contre des stubs JavaFX, non exécutées"],
      ],
    },
    "ai-locale": {
      title: "AI Locale",
      summary:
        "Un assistant IA multi-agents et privé sur le GPU d'un portable : neuf agents planifient, travaillent en parallèle et se relisent, avec de vrais outils qui demandent l'autorisation avant toute action risquée.",
      status: "Projet du portfolio",
      role: "Idée, exigences, architecture et règles de sécurité ; implémentation écrite avec un assistant IA de programmation et relue par moi",
      problem:
        "Les assistants dans le cloud sont puissants mais envoient chaque document, fichier et question sur les serveurs de quelqu'un d'autre, et une simple fenêtre de chat cache comment une réponse est produite. Je voulais l'inverse : un assistant qui tourne sur mon portable Windows (RTX 5070 Laptop, 8 Go de VRAM), peut agir sur des fichiers, du code et le web, n'agit jamais sans permission et rend son raisonnement visible comme une équipe de spécialistes dont chaque étape peut être inspectée.",
      users: [
        "Un développeur qui veut de l'aide sur du code, des documents et des recherches sans envoyer de données privées à une API cloud.",
        "Quiconque évalue les systèmes multi-agents et veut voir ce que fait chaque agent et pourquoi.",
      ],
      features: [
        "Neuf agents : coordinateur, chercheur, programmeur, analyste, rédacteur, opérateur, navigateur web, spécialiste de la vision et critique. Ils partagent un seul modèle local, chacun avec ses propres instructions et outils.",
        "Plan en JSON avec dépendances ; les tâches indépendantes s'exécutent en parallèle sur les slots parallèles de llama.cpp ; un tableau partagé et un outil pour demander l'aide d'un collègue.",
        "Un critique relit chaque résultat avec les preuves des outils et renvoie le travail avec des indications concrètes.",
        "De vrais outils : fichiers de projet dans des dossiers autorisés, code Python et commandes shell, lecture de Word, Excel, PowerPoint et PDF, recherche web, lecture de pages et un navigateur Chromium automatisé.",
        "Vision et OCR : analyse d'images avec un modèle multimodal, PDF numérisés lus avec Tesseract ou avec le modèle de vision.",
        "RAG local sur les documents importés avec citation du fichier et de la page, mémoire persistante modifiable par l'utilisateur, tableau de bord matériel en direct, sauvegardes et journal de chaque appel d'outil.",
        "Un bureau 3D en three.js où les agents vont en réunion, se passent tâches et documents et réagissent aux approbations, animé uniquement par de vrais événements du moteur.",
      ],
      screenshots: [
        {
          alt: "Bureau 3D avec neuf agents robots ronds à leurs bureaux autour d'une table de réunion, un tableau blanc avec des notes et une barre de mission indiquant trois tâches sur quatre terminées.",
          caption:
            "Le bureau 3D pendant une exécution avec le modèle scénarisé des tests : les événements sont réels, les réponses du modèle sont scénarisées.",
        },
        {
          alt: "Page Outils listant chaque outil des agents, son niveau de risque, s'il demande une approbation et quels agents peuvent l'utiliser, sous des cartes d'état pour le web, le navigateur, la vision et l'OCR.",
          caption:
            "Chaque outil affiche son niveau de risque, sa règle d'approbation et les agents autorisés à l'utiliser.",
        },
      ],
      diagram: {
        title: "Architecture d'AI Locale",
        caption:
          "Chaque agent est le même modèle local avec un rôle différent. Les outils s'exécutent dans le backend, jamais dans le modèle, et les outils risqués attendent l'utilisateur.",
      },
      decisions: [
        {
          title: "Un modèle, plusieurs rôles",
          body: "Huit gigaoctets de VRAM contiennent un modèle multimodal de 8B, pas neuf. Les agents sont donc des rôles : un prompt système et une liste d'outils autorisés au-dessus du même modèle. Les slots parallèles de llama.cpp permettent à deux agents de générer en même temps ; le contexte est partagé entre les slots, donc chaque agent reçoit des résumés du travail des autres plutôt que les conversations complètes.",
        },
        {
          title: "Le modèle demande, le backend décide",
          body: "Le modèle peut seulement demander un appel d'outil. Le backend vérifie que l'agent peut utiliser cet outil, résout les chemins dans les dossiers autorisés, bloque les commandes destructrices et met en pause le code, les commandes shell, les écrasements et les envois de formulaires jusqu'à ce que l'utilisateur approuve le texte exact affiché. Rien de ce que le modèle écrit ne peut lui accorder une nouvelle permission.",
        },
        {
          title: "Le contenu web est une donnée, pas une instruction",
          body: "Les pages et les résultats de recherche sont marqués comme contenu non fiable avant qu'un agent les voie, et les outils web et le navigateur refusent les adresses locales et privées, y compris après une redirection, pour qu'une page ne puisse pas faire atteindre à un agent le serveur du modèle ou l'API de l'assistant lui-même.",
        },
        {
          title: "Des animations seulement pour ce qui se passe",
          body: "Le bureau 3D n'a pas de chorégraphie propre : les agents marchent, tapent ou célèbrent seulement quand le moteur émet l'événement correspondant (plan, tâche, outil, consultation, relecture, approbation). Mettre l'animation en pause ne met jamais le vrai travail en pause.",
        },
      ],
      code: {
        caption: "Le contrôle des approbations dans l'orchestrateur",
      },
      testing:
        "58 tests automatisés s'exécutent sans GPU en remplaçant le modèle par un modèle scénarisé et déterministe : planification avec dépendances, exécution en parallèle, relectures du critique, consultations, approbations accordées et refusées, annulation et modèle injoignable ; l'API HTTP et ses règles de sécurité ; les outils de fichiers avec sauvegardes et chemins interdits ; l'analyse du web et la protection SSRF ; une vraie session Chromium sur un site local (liens, un envoi de formulaire qui demande une approbation, un champ mot de passe que l'agent doit refuser) ; et un vrai OCR d'une image et d'un PDF numérisé avec Tesseract. L'interface et le bureau 3D ont été vérifiés dans un navigateur headless, y compris une exécution complète enregistrée.",
      deployment:
        "Tourne sous Windows 11 sur l'ordinateur de l'utilisateur : un script PowerShell vérifie le matériel, crée l'environnement Python et, après confirmation, télécharge llama.cpp avec CUDA, Qwen3-VL-8B avec son projecteur visuel, un modèle d'embeddings et Chromium. Le serveur écoute sur 127.0.0.1 ; l'accès à distance passe par un VPN avec un jeton, et le panneau d'administration reste local.",
      limitations: [
        "Un modèle local de 8B fait plus d'erreurs que les grands modèles cloud sur les tâches longues en plusieurs étapes ; les grands projets doivent être découpés en demandes plus petites.",
        "Le code et les commandes shell s'exécutent avec les droits de l'utilisateur après approbation ; il n'y a pas encore de sandbox en conteneur.",
        "Pas encore exécuté de bout en bout avec le vrai modèle sur l'ordinateur cible ; vitesse et qualité des réponses non mesurées.",
        "Pas d'e-mail, d'agenda ni d'automatisation d'applications de bureau.",
      ],
      roadmap: [
        "Exécution et mesures sur le portable avec RTX 5070.",
        "Un exécuteur isolé pour le code généré.",
        "Un agent base de données avec SQL en lecture seule par défaut.",
        "Entrée et sortie vocales avec whisper.cpp.",
      ],
      contribution:
        "Conçu et dirigé par Ahmad : exigences, conception multi-agents, règles de sécurité et critères d'acceptation, affinés en plusieurs itérations. Le code a été écrit avec un assistant IA de programmation ; il est couvert par les tests décrits plus haut et disponible sur demande.",
      ledger: [
        [
          "Planification, tâches en parallèle, relectures du critique, consultations",
          null,
          "Tests de l'orchestrateur avec un modèle scénarisé",
        ],
        ["Approbations, dossiers autorisés, commandes bloquées, SSRF", null, "Tests des outils et de l'API"],
        [
          "Navigateur automatisé : ouverture, clic, envoi de formulaire avec approbation",
          null,
          "Test Playwright sur un site local",
        ],
        ["OCR de PDF numérisés et d'images", null, "Test avec Tesseract"],
        [
          "Bureau 3D piloté par les événements du moteur",
          null,
          "Rendu en WebGL logiciel ; images par seconde sur le GPU non mesurées",
        ],
        ["Réponses du vrai modèle sur l'ordinateur cible", null, "Pas encore exécuté"],
        ["Scripts d'installation et de démarrage pour Windows", null, "Écrits, non exécutés"],
      ],
    },
    "al-kassar-home": {
      title: "Al Kassar Home",
      summary:
        "Une boutique en ligne pensée d'abord en arabe pour un commerce familial d'articles pour la maison ouvert depuis 1992 sur la route côtière du Akkar, au Liban : produits avec prix, commandes, codes de réduction, espace d'administration et chat IA.",
      status: "Site en ligne",
      role: "Projet client : besoins, structure, contenus et mise en place de l'administration ; code écrit avec un assistant IA de programmation sous ma direction",
      problem:
        "Le magasin vend des articles pour la maison, des services de table, des cafetières arabes et des trousseaux de mariage, fournit des hôtels et livre dans tout le Liban et en Syrie, mais les clients ne pouvaient voir les produits qu'en se déplaçant ou en appelant. Le propriétaire voulait un catalogue avec de vrais prix qu'il gère lui-même, et un moyen de recevoir des commandes de tout le pays.",
      users: [
        "Des familles et des hôtels au Liban et en Syrie qui parcourent le catalogue et commandent avec livraison.",
        "Le propriétaire du magasin et un second administrateur, qui gèrent produits, prix, codes de réduction et commandes.",
      ],
      features: [
        "Catalogue de produits avec de vrais prix, géré par le magasin.",
        "Commandes avec informations de livraison et codes de réduction définis par les administrateurs.",
        "Un espace d'administration réservé à deux comptes.",
        "Un chat IA pour les questions des clients.",
        "Interface pensée d'abord en arabe, avec la marque Al Kassar Home du magasin en bordeaux et or.",
      ],
      limitations: [
        "Pas encore de paiement en ligne ; le propriétaire a demandé Wish Money.",
        "Le domaine kassar.store est acheté, mais la boutique tourne encore sur son adresse Netlify.",
      ],
      roadmap: ["Paiement en ligne avec Wish Money.", "Passage de la boutique sur le domaine kassar.store."],
      contribution:
        "Projet pour une entreprise familiale. Ahmad a recueilli les besoins, défini la structure et les règles d'administration, préparé les contenus et configuré l'hébergement ; le code a été écrit avec un assistant IA de programmation sous sa direction.",
      ledger: [
        ["Nom du magasin, produits, services et zone de livraison", null, "Site en ligne, décembre 2026"],
        [
          "Catalogue, commandes, codes de réduction, administration et chat IA",
          null,
          "Décrit par l'auteur ; code non relu ici",
        ],
        ["Interface pensée d'abord en arabe", null, "Métadonnées du site en ligne, décembre 2026"],
      ],
    },
    "ai-video-factory": {
      title: "AI Video Factory",
      summary:
        "Une chaîne de production qui transforme un brief, des images réelles et du contenu généré en vidéos courtes finies pour YouTube Shorts, TikTok et Instagram Reels : orchestration des modèles, génération, synchronisation labiale, sous-titres, compositing et export.",
      status: "Terminé",
      org: "AHMADECODE Studio",
      role: "Idée, conception de la chaîne et direction créative ; code écrit avec des assistants IA de programmation sous ma direction",
      problem:
        "Les vidéos verticales courtes demandent beaucoup d'étapes lentes à faire à la main : générer les scènes, synchroniser une voix avec un visage, écrire les sous-titres, mêler images réelles et générées et exporter pour chaque plateforme. Les services de génération payants coûtent à chaque clip. Le but était une seule chaîne sur GPU, avec des modèles ouverts, où une personne ne donne que l'objectif, le matériel, ses retours et l'approbation finale.",
      users: [
        "Les chaînes AHMADECODE, y compris des vidéos en arabe libanais.",
        "Des entreprises qui veulent de courtes vidéos promotionnelles (prévu).",
      ],
      features: [
        "Orchestration de modèles ouverts d'image et de vidéo dans ComfyUI.",
        "Synchronisation labiale d'une voix enregistrée ou générée sur un visage.",
        "Sous-titres, compositing d'images réelles et générées et export au format vertical avec FFmpeg.",
        "La génération lourde tourne sur une machine avec GPU ; un portable Windows avec WSL2 lance et pilote les tâches.",
        "Une étape d'approbation humaine avant toute livraison.",
      ],
      limitations: [
        "Le temps de GPU est la principale limite au nombre de vidéos produites.",
        "La qualité dépend des modèles ouverts disponibles ; les plans difficiles demandent encore une reprise humaine.",
      ],
      roadmap: ["Une page web où les clients commandent une vidéo et suivent son avancement."],
      contribution:
        "Ahmad a conçu la chaîne, choisi les modèles et les outils, dirige chaque vidéo et approuve le montage final ; le code d'automatisation a été écrit avec des assistants IA de programmation sous sa direction.",
      ledger: [
        ["Étapes et outils de la chaîne", null, "Décrit par l'auteur ; code non relu ici"],
        ["Vidéos produites pour les chaînes AHMADECODE", null, "Décrit par l'auteur"],
      ],
    },
    "ai-security-audit": {
      title: "AI Security",
      summary:
        "Un prototype qui contrôle la configuration HTTP et les cookies d'un site à partir de preuves collectées avec l'accord du propriétaire, et rédige un rapport avec des corrections concrètes.",
      status: "En développement",
      role: "Seul auteur : périmètre, contrôles et format du rapport",
      problem:
        "Les sites des petites entreprises sont souvent mis en ligne avec des en-têtes de sécurité et des réglages de cookies faibles que personne ne revérifie après le lancement. Un test d'intrusion complet leur coûte trop cher, mais une revue attentive de la configuration trouve tôt beaucoup de problèmes, à condition de ne porter que sur des systèmes autorisés par le propriétaire.",
      users: ["Les propriétaires de sites de petites entreprises et les développeurs qui les maintiennent."],
      features: [
        "Contrôle des en-têtes de sécurité HTTP et des attributs des cookies sur des preuves autorisées.",
        "Un rapport qui explique chaque problème et comment le corriger.",
      ],
      limitations: [
        "Un prototype : il ne contrôle que la configuration, pas la logique de l'application.",
        "Il ne travaille que sur des preuves autorisées par le propriétaire, par choix.",
      ],
      roadmap: [
        "Tri des problèmes assisté par l'IA.",
        "Analyse du code source.",
        "Contrôles alignés sur les recommandations de l'OWASP.",
      ],
      contribution: "Ahmad définit les contrôles, la règle d'autorisation et le format du rapport.",
      ledger: [
        ["Contrôles HTTP et cookies avec rapport et corrections", null, "Décrit par l'auteur ; code non relu ici"],
        ["Tri par IA, analyse du code, contrôles OWASP", null, "Prévu, pas encore réalisé"],
      ],
    },
    "buongusto-order-printing": {
      title: "Impression automatique des commandes chez Buon Gusto",
      summary:
        "Le volet matériel et réseau du système de commande de la pizzeria : quand l'équipe accepte une commande en ligne, le ticket s'imprime tout seul sur une imprimante thermique en cuisine, sans ordinateur allumé et sans toucher au modem du local.",
      status: "En production",
      role: "Choix du matériel, conception du réseau, configuration du routeur et de l'imprimante, test à domicile et installation sur place ; code du routeur et du back-office écrit avec un assistant IA de programmation sous ma direction",
      problem:
        "Les commandes en ligne arrivaient dans le back-office, mais dans une petite cuisine en plein service personne n'a le temps de les recopier, et un ticket oublié, ce sont des pizzas en retard. Le propriétaire a fixé des limites claires : pas de Raspberry Pi, pas de mini PC ni d'ordinateur allumé dans le local, pas de serveur cloud facturé chaque mois, aucune modification du modem Fastweb. Le seul matériel nouveau autorisé était l'imprimante et un petit routeur, et après l'installation tout devait tourner sans intervention.",
      users: [
        "Les pizzaïolos et l'équipe, qui reçoivent un ticket imprimé pour chaque commande acceptée.",
        "Le propriétaire, qui n'accepte les commandes que depuis le back-office sur la tablette du local.",
      ],
      features: [
        "Un routeur de voyage GL.iNet, branché au modem Fastweb de la pizzeria, récupère les commandes acceptées dans la base de données et les envoie à l'imprimante thermique sur le réseau local.",
        "Le routeur vérifie souvent uniquement pendant les heures d'ouverture, pour ne jamais épuiser l'offre gratuite de la base de données.",
        "Réimpression depuis le back-office quand un ticket se perd ou que le papier manque.",
        "Des règles pensées pour une petite équipe : alerte forte et longue pour les nouvelles commandes, acceptation automatique après 5 minutes, commande marquée prête 5 minutes après l'heure du client.",
        "Quand la cuisine est pleine, l'équipe peut proposer un autre horaire ; le client accepte ou refuse, et sans réponse la commande est annulée au bout de 20 minutes. Chaque changement est envoyé au client par e-mail.",
      ],
      decisions: [
        {
          title: "C'est le local qui demande ; rien n'entre de l'extérieur",
          body: "Le routeur va chercher lui-même les impressions au lieu d'attendre des connexions venues de l'extérieur. Aucun port n'est ouvert sur le réseau de la pizzeria et le modem Fastweb reste exactement tel que l'opérateur l'a configuré.",
        },
        {
          title: "Pas d'ordinateur en plus ni de serveur cloud",
          body: "La première conception envoyait les impressions d'une file dans le cloud vers le local à travers un VPN WireGuard. Elle fonctionnait sur le papier mais ajoutait un serveur à payer et à maintenir ; elle a été remplacée par le routeur qui lit directement la base de données existante : le seul matériel nouveau est l'imprimante et un routeur de poche.",
        },
        {
          title: "Rester dans l'offre gratuite",
          body: "La base de données est sur l'offre gratuite de Supabase, qui a des limites. Au lieu d'interroger toute la journée, le routeur interroge souvent seulement aux heures d'ouverture, et le quota est consommé quand les commandes arrivent vraiment.",
        },
      ],
      testing:
        "Configuré et testé d'abord à domicile, avec le même routeur, la même imprimante et des rouleaux de 80 mm, puis installé dans la pizzeria le 18 décembre 2026 et vérifié avec des commandes de test, supprimées ensuite sans toucher aux comptes clients. L'impression est utilisée chaque jour depuis.",
      deployment:
        "Routeur relié par câble au modem de la pizzeria, imprimante sur le réseau local près de la cuisine, back-office toujours ouvert sur une tablette avec support. Aucun ordinateur, serveur ou abonnement ajouté.",
      limitations: [
        "L'impression dépend de la connexion internet et du courant du local ; en cas de coupure, les tickets s'impriment au retour ou sont réimprimés depuis le back-office.",
        "Le papier et l'entretien de l'imprimante restent manuels.",
      ],
      roadmap: [
        "Enregistrement des commandes en ligne acceptées dans la caisse enregistreuse Labware du local.",
        "Paiement en ligne via le prestataire déjà utilisé par le local, à l'étude.",
      ],
      contribution:
        "Ahmad a choisi le matériel, conçu le flux avec le propriétaire, configuré le routeur et l'imprimante, tout testé à domicile et réalisé l'installation dans la pizzeria ; le code a été écrit avec un assistant IA de programmation sous sa direction.",
      ledger: [
        ["Impression installée et utilisée dans la pizzeria", null, "Installée par l'auteur le 18 décembre 2026"],
        ["Modèles du routeur, de l'imprimante et du modem", null, "Matériel choisi et configuré par l'auteur"],
        [
          "Règles des commandes : alertes, acceptation et « prête » automatiques, propositions d'horaire",
          null,
          "Décrit par l'auteur ; code non relu ici",
        ],
      ],
    },
  },
};
