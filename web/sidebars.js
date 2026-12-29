// @ts-check
// Les dates des séances viennent du site du département (fiches des profs, calendrier scolaire, cours annulés ou
// déplacés) : config.js donne le numéro du cours, et chaque séance son rang, « seance: 13 » pour la 13e rencontre
// de chaque groupe. Un groupe qui ne suit pas l'ordre commun a son propre numéro : seance: { defaut: 14, "1010": 15 }.
// Voir le wiki du gabarit (MainDocsCalendar).

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  // H27 : 30 séances. 🤖 = avec IA (Claude Code ou équivalent), ✍️ = à la main, 📝 = test papier 10 min, 💻 = examen sans IA
  docs: [
    {
      type: "doc",
      label: "1 - Plan de cours + le choc 🤖",
      id: "cours/choc-claude",
      customProps: {
        evaluation: "Repo d'exercices créé",
        seance: 1,
      },
    },
    {
      type: "doc",
      label: "2 - Retour, rôles, l'interface avec Claude 🤖",
      id: "cours/revision",
      customProps: {
        description: "Retour sur le choc, qui fait quoi (Claude, toi, le prof), Claude produit l'interface du TP1 après un plan",
        evaluation: "Établissement choisi, PLAN-UI.md et AGENTS.md",
        avancementLabel: "TP1",
        avancement: 0.25,
        seance: 2,
      },
    },
    {
      type: "doc",
      label: "3 - HTTP et Retrofit : premier GET 📝",
      id: "cours/reseau-get",
      customProps: {
        description: "Requête, réponse, Retrofit GET sur Léo2000; capsules HTTP et lambda",
        evaluation: "📝 Test T1 : valeurs, expressions, types",
        avancementLabel: "TP1",
        avancement: 0.4,
        seance: 3,
      },
    },
    {
      type: "doc",
      label: "4 - POST et DTO",
      id: "cours/reseau-post-dto",
      customProps: {
        description: "Envoyer des données à Léo2000, DTO côté client, onResponse contre onFailure",
        avancementLabel: "TP1",
        avancement: 0.55,
        seance: 4,
      },
    },
    {
      type: "doc",
      label: "5 - Cookie et session",
      id: "cours/reseau-cookie",
      customProps: {
        description: "Connexion et déconnexion sur Léo2000, le cookie de session; capsule Origin et Referer",
        avancementLabel: "TP1",
        avancement: 0.7,
        seance: 5,
      },
    },
    {
      type: "doc",
      label: "6 - 6 langues, travail TP1 📝",
      id: "cours/multilingue",
      customProps: {
        description: "L'app en 6 langues, temps de travail sur le TP1, conversation à blanc sur demande",
        evaluation: "📝 Test T2 : portée, lambdas, état",
        avancementLabel: "TP1",
        avancement: 0.9,
        seance: 6,
      },
    },
    {
      type: "doc",
      label: "7 - Remise TP1, conversations",
      id: "cours/remise-tp1",
      className: "remise-tp1",
      customProps: {
        description: "Conversations d'évaluation du TP1 sans IA",
        evaluation: "Remise TP1 (10%)",
        avancementLabel: "TP1 - Remis",
        avancement: 1,
        seance: 7,
      },
    },
    {
      type: "doc",
      label: "8 - Lire Léo2000 : premiers pas Spring",
      id: "cours/lire-leo2000",
      customProps: {
        description: "Contrôleur, service, dépôt : suivre une requête dans le code de Léo2000",
        avancementLabel: "TP2",
        avancement: 0.05,
        seance: 8,
      },
    },
    {
      type: "doc",
      label: "9 - Ajouter une route à Léo2000 📝",
      id: "cours/lire-leo2000",
      customProps: {
        description: "Première route du TP2, de l'API à l'écran; temps TP2",
        evaluation: "📝 Test T3 : trace client-serveur, DTO",
        avancementLabel: "TP2",
        avancement: 0.1,
        seance: 9,
      },
    },
    {
      type: "doc",
      label: "10 - Spring Boot",
      id: "cours/spring-java",
      customProps: {
        avancementLabel: "TP2",
        avancement: 0.2,
        seance: 10,
      },
    },
    {
      type: "doc",
      label: "11 - Cycle de vie Spring",
      id: "cours/cycle-vie-spring",
      customProps: {
        seance: 11,
      },
    },
    {
      type: "doc",
      label: "12 - Spring par Claude 📝",
      id: "cours/spring-par-claude",
      customProps: {
        evaluation: "📝 Test T4 : cycle de vie, trace serveur",
        seance: 12,
      },
    },
    {
      type: "doc",
      label: "13 - Formatif intra 💻",
      id: "cours/formatif-intra",
      customProps: {
        description: "Examens intra des sessions passées, à faire sans IA",
        evaluation: "💻 Formatif, sans IA",
        seance: 13,
      },
    },
    {
      type: "doc",
      label: "14 - Examen intra 💻",
      id: "cours/examen",
      className: "examen",
      customProps: {
        description: "Papier + machine, sans IA",
        evaluation: "💻 Examen intra (15%)",
        seance: 14,
      },
    },
    {
      type: "doc",
      label: "15 - Débogage, Claude et les logs",
      id: "cours/debogage",
      customProps: {
        avancementLabel: "TP2",
        avancement: 0.4,
        seance: 15,
      },
    },
    {
      type: "doc",
      label: "16 - Le légacy Omnivax",
      id: "cours/systeme-legacy",
      customProps: {
        avancementLabel: "TP2",
        avancement: 0.7,
        seance: 16,
      },
    },
    {
      type: "doc",
      label: "17 - Claude hors du cours : le cloud",
      id: "cours/claude-cloud",
      customProps: {
        avancementLabel: "TP2",
        avancement: 0.85,
        seance: 17,
      },
    },
    {
      type: "doc",
      label: "18 - Erreurs HTTP, GUI, attente — remise TP2 📝",
      id: "cours/erreur-http",
      className: "remise-tp2",
      customProps: {
        description: "Codes HTTP, exceptions, messages à l'utilisateur, attente du serveur",
        evaluation: "📝 Test T5 : erreurs, codes HTTP · Remise TP2 (15%)",
        avancementLabel: "TP2 - Remis",
        avancement: 1,
        seance: 18,
      },
    },
    {
      type: "doc",
      label: "19 - Déploiement réel I",
      id: "cours/deploiement-reel",
      customProps: {
        avancementLabel: "TP3",
        avancement: 0.1,
        seance: 19,
      },
    },
    {
      type: "doc",
      label: "20 - Déploiement réel II 📝",
      id: "cours/deploiement-reel",
      customProps: {
        description: "Finir la mise en production du fil rouge",
        evaluation: "📝 Test T6 : déploiement, où tourne quoi",
        seance: 20,
      },
    },
    {
      type: "doc",
      label: "21 - Cybersec : injections",
      id: "cours/injection",
      customProps: {
        description: "Injection SQL et injection JavaScript",
        avancementLabel: "TP3",
        avancement: 0.3,
        seance: 21,
      },
    },
    {
      type: "doc",
      label: "22 - Cybersec : crypto",
      id: "cours/injection",
      customProps: {
        description: "Chiffrement et hachage",
        seance: 22,
      },
    },
    {
      type: "doc",
      label: "23 - Cybersec : contrôle d'accès 📝",
      id: "cours/controle-acces",
      customProps: {
        evaluation: "📝 Test T7 : trouver la faille",
        seance: 23,
      },
    },
    {
      type: "doc",
      label: "24 - Cybersec élargie",
      id: "cours/cybersec-elargie",
      customProps: {
        avancementLabel: "TP3",
        avancement: 0.6,
        seance: 24,
      },
    },
    {
      type: "doc",
      label: "25 - CTF 🏴‍☠️",
      id: "cours/ctf",
      customProps: {
        seance: 25,
      },
    },
    {
      type: "doc",
      label: "26 - Durcir sa prod 📝",
      id: "cours/durcir-prod",
      customProps: {
        evaluation: "📝 Test T8 : synthèse sécurité",
        seance: 26,
      },
    },
    {
      type: "doc",
      label: "27 - Compatibilité API — remise TP3",
      id: "cours/compatibilite-api",
      className: "remise-tp3",
      customProps: {
        description: "Versions d'API Android et émulateurs; causerie DTO et cookies",
        evaluation: "Remise TP3 (15%)",
        avancementLabel: "TP3 - Remis",
        avancement: 1,
        seance: 27,
      },
    },
    {
      type: "doc",
      label: "28 - Formatif final 💻",
      id: "cours/formatif-final",
      customProps: {
        description: "Correction TP3, stratégie et examens finaux des sessions passées, à faire sans IA",
        evaluation: "💻 Formatif, sans IA",
        seance: 28,
      },
    },
    {
      type: "doc",
      label: "29 - Examen final 💻",
      id: "cours/examen",
      className: "examen",
      customProps: {
        description: "Papier + machine, sans IA",
        evaluation: "💻 Examen final (25%)",
        seance: 29,
      },
    },
    {
      type: "doc",
      label: "30 - Revue des copies (optionnelle)",
      id: "cours/revue-copies",
      customProps: {
        description: "Séance optionnelle : consultation et révision des copies de l'examen final",
        seance: 30,
      },
    },
    {
      type: "doc",
      label: "📝 Tests papier",
      id: "cours/tests-papier",
    },
  ],
  tp: [{ type: "autogenerated", dirName: "02-tp" }],
  recettes: [{ type: "autogenerated", dirName: "03-recettes" }],
  capsules: [{ type: "autogenerated", dirName: "04-capsules" }],
};

module.exports = sidebars;
