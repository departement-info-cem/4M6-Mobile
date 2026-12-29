// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion
import { themes } from "prism-react-renderer";

const siteConfig = require("./config");

const lightCodeTheme = themes.vsLight;
const darkCodeTheme = themes.vsDark;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: siteConfig.nom,
  tagline: siteConfig.description,
  url: "https://info.cegepmontpetit.ca/",
  baseUrl: `/${siteConfig.nomUrl}/`,
  onBrokenLinks: "throw",
  markdown: { mermaid: true, hooks: { onBrokenMarkdownLinks: "warn" } },
  stylesheets: [
    { href: "https://fonts.googleapis.com", rel: "preconnect" },
    { href: "https://fonts.gstatic.com", rel: "preconnect", crossorigin: "anonymous" },
    {
      href: "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400..700;1,400..700&display=swap",
      rel: "stylesheet",
    },
  ],
  favicon: "img/favicon.ico",

  organizationName: "departement-info-cem",
  projectName: siteConfig.nomUrl,
  deploymentBranch: "gh-pages",
  trailingSlash: false,

  i18n: {
    defaultLocale: "fr",
    locales: ["fr"],
  },

  // Tous les sites de info.cegepmontpetit.ca partagent le même localStorage. Un
  // thème inconnu de Docusaurus (ex. : « clair », enregistré par le site du
  // département en novembre 2026) cache le logo et l'icône du bouton de thème.
  // Il est donc effacé avant que Docusaurus le lise.
  headTags: [
    {
      tagName: "script",
      attributes: {},
      innerHTML:
        'try { if (!["light", "dark"].includes(localStorage.getItem("theme"))) localStorage.removeItem("theme"); } catch {}',
    },
  ],

  themes: ["@docusaurus/theme-mermaid"],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          routeBasePath: "/",
          editUrl: `https://github.com/departement-info-cem/${siteConfig.nomUrl}/tree/main/web`,
        },
        theme: {
          customCss: [require.resolve("./src/css/custom.css")],
        },
      }),
    ],
  ],

  plugins: [
    "@docusaurus/plugin-ideal-image",
    [require.resolve("./plugins/docs-metadata"), { docsDir: "docs/01-cours" }],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      docs: {
        sidebar: {
          hideable: true,
        },
      },
      navbar: {
        title: siteConfig.nom,
        logo: {
          alt: "Logo CEM",
          src: "img/logo.svg",
        },
        items: [
          {
            // Mène au prochain cours selon le calendrier de sidebars.js
            type: "custom-prochainCours",
            position: "left",
            sidebarId: "docs",
            label: "Cours",
          },
          {
            // Mène au TP de la prochaine remise (className remise-tpN dans sidebars.js)
            type: "custom-tpCourant",
            position: "left",
            sidebarId: "tp",
            label: "Travaux Pratiques",
          },
          {
            type: "docSidebar",
            position: "left",
            sidebarId: "recettes",
            label: "Recettes",
          },
          {
            type: "docSidebar",
            position: "left",
            sidebarId: "capsules",
            label: "Capsules",
          },
          {
            type: "doc",
            docId: "mantras",
            position: "right",
            label: "Mantras",
          },
          //          {
          //            label: "Skill Tree",
          //            href: `https://info.cegepmontpetit.ca/4M6-Mobile/file/4M6.html`,
          //            position: "right",
          //          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Sources",
            items: [
              {
                label: "GitHub",
                href: `https://github.com/departement-info-cem/${siteConfig.nomUrl}`,
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()}. ${
          siteConfig.nom
        }. CÉGEP Édouard-Montpetit.`,
      },
      // Recherche Algolia (DocSearch), même configuration que 5N6 — vérifier/créer l'index « 4M6 » dans Algolia
      algolia: {
        container: "#docsearch",
        appId: "JXEBS5YLBJ",
        apiKey: "9092f1b80fb1857cb63daf95e1b402ec",
        indexName: "4M6",
        contextualSearch: false,
        searchPagePath: "search",
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ["csharp", "java", "dart", "kotlin"],
      },
      metadata: [
        {
          name: "keywords",
          content: `${siteConfig.nom}, ${siteConfig.description}, informatique, technique, cégep, cegep, édouard-montpetit, edouard-montpetit, édouard montpetit, edouard montpetit`,
        },
      ],
    }),
};

module.exports = config;
