import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import type * as OpenApiPlugin from "docusaurus-plugin-openapi-docs";
import { createInfoPageMD } from "./src/openapi/createInfoPageMD";

const config: Config = {
  title: "XenForo Documentation",
  tagline: "Documentation for XenForo",
  favicon: "img/favicon.png",

  url: "https://docs.xenforo.com",
  baseUrl: "/",
  trailingSlash: false,

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    faster: true, // Enable modernized build infrastructure
  },

  onBrokenAnchors: "throw",

  markdown: {
    // .md is CommonMark, so a brace or angle bracket in prose can't break the
    // build; .mdx is MDX
    format: "detect",
    hooks: {
      onBrokenMarkdownLinks: "throw",
    },
  },

  presets: [
    [
      "@docusaurus/preset-classic",
      {
        blog: false,
        pages: false,

        theme: {
          customCss: ["./src/css/custom.css"],
        },

        docs: {
          routeBasePath: "/",
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/xenforo-ltd/docs/edit/main/",
          docItemComponent: "@theme/ApiItem",
        },

        sitemap: {
          lastmod: "datetime",
          changefreq: null,
          priority: null,
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      "docusaurus-plugin-openapi-docs",
      {
        id: "api",
        docsPluginId: "classic",

        config: {
          xenforo: {
            specPath: "static/api/openapi.json",
            outputDir: "docs/api",
            infoTemplate: "./src/openapi/infoTemplate.mustache",
            downloadUrl: "https://docs.xenforo.com/api/openapi.json",
            hideSendButton: true,
            showSchemas: true,

            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag",
            },

            markdownGenerators: {
              createInfoPageMD,
            },
          } satisfies OpenApiPlugin.Options,
        },
      },
    ],
  ],

  themes: ["docusaurus-theme-openapi-docs"],

  themeConfig: {
    image: "img/xenforo-social-card.png",

    colorMode: {
      respectPrefersColorScheme: true,
    },

    docs: {
      sidebar: {
        autoCollapseCategories: true,
      },
    },

    navbar: {
      title: "Documentation",

      logo: {
        src: "img/logo.svg",
        alt: "XenForo",
        width: 124,
        height: 26,
      },

      items: [
        {
          type: "docSidebar",
          sidebarId: "manual",
          label: "Manual",
          position: "left",
        },
        {
          type: "docSidebar",
          sidebarId: "developers",
          label: "Developers",
          position: "left",
        },
        {
          type: "docSidebar",
          sidebarId: "api",
          label: "API",
          position: "left",
        },

        {
          label: "Community",
          href: "https://xenforo.com/community/",
          position: "right",
        },
        {
          label: "GitHub",
          href: "https://github.com/xenforo-ltd/docs",
          position: "right",
        },
      ],
    },

    footer: {
      copyright: `&copy; 2010-${String(new Date().getFullYear())} XenForo Ltd.`,

      logo: {
        src: "img/logo.svg",
        alt: "XenForo",
        href: "https://xenforo.com",
        width: 200,
        height: 72,
      },

      links: [
        {
          title: "Actions",
          className: "p-footer-buttons",
          items: [
            {
              label: "Buy XenForo",
              href: "https://xenforo.com/purchase/",
              className: "p-footer-button",
            },
            {
              label: "Try a demo",
              href: "https://xenforo.com/demo/",
              className: "p-footer-button",
            },
          ],
        },
        {
          title: "Social",
          className: "p-footer-social",
          items: [
            {
              label: "@XenForo",
              href: "https://x.com/xenforo/",
              className: "p-footer-social--x",
            },
            {
              label: "XenForo",
              href: "https://facebook.com/XenForo/",
              className: "p-footer-social--facebook",
            },
          ],
        },
        {
          title: "Products",
          items: [
            {
              label: "Forum",
              href: "https://xenforo.com/solutions/#xf",
            },
            {
              label: "Media gallery",
              href: "https://xenforo.com/solutions/#xfmg",
            },
            {
              label: "Resource manager",
              href: "https://xenforo.com/solutions/#xfrm",
            },
            {
              label: "Enhanced search",
              href: "https://xenforo.com/solutions/#xfes",
            },
            {
              label: "Importers",
              href: "https://xenforo.com/solutions/#migration",
            },
          ],
        },
        {
          title: "Sales",
          items: [
            {
              label: "Features",
              href: "https://xenforo.com/features/",
            },
            {
              label: "Buy XenForo",
              href: "https://xenforo.com/purchase/",
            },
            {
              label: "Pre-sales questions",
              href: "https://xenforo.com/community/forums/xenforo-pre-sales-and-feedback.5/",
            },
            {
              label: "Admin demo",
              href: "https://xenforo.com/demo/",
            },
          ],
        },
        {
          title: "Customers",
          items: [
            {
              label: "Account area",
              href: "https://xenforo.com/customers/",
            },
            {
              label: "Get support",
              href: "https://xenforo.com/customers/support",
            },
            {
              label: "Community",
              href: "https://xenforo.com/community/",
            },
            {
              label: "License validation",
              href: "https://xenforo.com/customer-api/",
            },
          ],
        },
        {
          title: "Help",
          items: [
            {
              label: "Manual",
              href: "https://docs.xenforo.com",
            },
            {
              label: "Developer docs",
              href: "https://docs.xenforo.com/devs",
            },
            {
              label: "REST API docs",
              href: "https://docs.xenforo.com/api",
            },
            {
              label: "Help",
              href: "https://xenforo.com/help/",
            },
            {
              label: "Contact us",
              href: "https://xenforo.com/contact/",
            },
          ],
        },
        {
          title: "Legal",
          className: "p-footer-extra-links",
          items: [
            {
              label: "License agreement",
              href: "https://xenforo.com/license-agreement/",
            },
            {
              label: "Cloud service agreement",
              href: "https://xenforo.com/cloud-service-agreement/",
            },
            {
              label: "Privacy policy",
              href: "https://xenforo.com/privacy-policy/",
            },
          ],
        },
      ],
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: [
        "apacheconf",
        "bash",
        "diff",
        "ini",
        "less",
        "nginx",
        "php",
        "sql",
      ],
    },

    algolia: {
      appId: "YW6LXZMEKF",
      apiKey: "80cdb7d3922b3717ceec76c4d13ca2d6",
      indexName: "XenForo Documentation",
    },

    languageTabs: [
      {
        language: "curl",
        highlight: "bash",
        variants: ["curl"],
      },
      {
        language: "php",
        highlight: "php",
        variants: ["guzzle"],
      },
      {
        language: "javascript",
        highlight: "javascript",
        variants: ["fetch"],
      },
      {
        language: "go",
        highlight: "go",
        variants: ["native"],
      },
      {
        language: "python",
        highlight: "python",
        variants: ["requests"],
      },
    ],
  } satisfies Preset.ThemeConfig,
};

export default config;
