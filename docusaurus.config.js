// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Dev Notes",
  tagline: "Brain storage by a nerd, for nerds.",
  favicon: "img/favicon.ico",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://amandagibson.github.io",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/dev-notes/",
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "amandagibson", // Usually your GitHub org/user name.
  projectName: "dev-notes", // Usually your repo name.

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: "./sidebars.js",
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl: "https://github.com/amandagibson",
        },
        // The blog is off for now; the posts in blog/ are kept for later.
        // To turn it on, delete `blog: false` and uncomment the settings below
        // (and the Blog link in the navbar further down).
        blog: false,
        // blog: {
        //   showReadingTime: true,
        //   feedOptions: {
        //     type: ["rss", "atom"],
        //     xslt: true,
        //   },
        //   // Please change this to your repo.
        //   // Remove this to remove the "edit this page" links.
        //   editUrl: "https://github.com//amandagibson",
        //   // Useful options to enforce blogging best practices
        //   onInlineTags: "warn",
        //   onInlineAuthors: "warn",
        //   onUntruncatedBlogPosts: "warn",
        // },
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Shown when the site is shared as a link (1200x630).
      image: "img/social-card.png",
      // Light only: the theme is light Platinum windows on a dark night sky,
      // so it already reads as both. See src/css/custom.css.
      colorMode: {
        defaultMode: "light",
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: "Dev Notes",
        logo: {
          alt: "Dev Notes",
          src: "img/logo.svg",
        },
        items: [
          {
            type: "docSidebar",
            sidebarId: "docsSidebar",
            position: "left",
            label: "Docs",
          },
          // uncomment this to show the blog link in the navbar
          // { to: "/blog", label: "Blog", position: "left" },
          {
            href: "https://github.com/amandagibson",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        // links: [
        //   {
        //     // title: "Docs",
        //     items: [
        //       {
        //         label: "Stack Overflow",
        //         href: "https://stackoverflow.com/users/10880329/amandagibson",
        //       },
        //     ],
        //   },
        //   {
        //     // title: "Community",
        //     items: [
        //       // {
        //       //   label: "Stack Overflow",
        //       //   href: "https://stackoverflow.com/users/10880329/amandagibson",
        //       // },
        //       {
        //         label: "Discord",
        //         href: "https://discord.com/users/576043485040476221",
        //       },
        //       // {
        //       //   label: "X",
        //       //   href: "https://x.com/docusaurus",
        //       // },
        //     ],
        //   },
        //   {
        //     // title: "More",
        //     items: [
        //       // {
        //       //   label: "Blog",
        //       //   to: "/blog",
        //       // },
        //       {
        //         label: "GitHub",
        //         href: "https://github.com/amandagibson",
        //       },
        //     ],
        //   },
        // ],
        copyright: `Copyright © ${new Date().getFullYear()} Amanda Gibson. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
