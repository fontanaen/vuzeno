import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { siteConfig } from "./app/lib/site-config";
import { getAppThemeFoucScript } from "./app/lib/themes";

export default defineNuxtConfig({
  compatibilityDate: "2026-07-18",

  devtools: { enabled: false },

  alias: {
    "#registry-ark": fileURLToPath(new URL("../../packages/registry/ark-ui", import.meta.url)),
  },

  modules: [
    "@nuxt/content",
    "@nuxtjs/color-mode",
    "nuxt-shiki",
    "@nuxt/fonts",
    "nuxt-llms",
    "@nuxtjs/sitemap",
    // Dev only. @nuxtjs/mdc adds `@nuxtjs/mdc > dep` entries to optimizeDeps.include, but it is a
    // transitive dependency that Bun's isolated install doesn't expose to apps/docs, so Vite can't
    // resolve them and Nuxt warns (NUXT_B7002). The docs never load these deps in the browser.
    // Still needed with Nuxt 4.7.1, @nuxt/content 3.17.0 and @nuxtjs/mdc 0.23.7.
    (_options, nuxt) => {
      nuxt.hook("vite:extendConfig", (config) => {
        if (!config.optimizeDeps?.include) {
          return;
        }

        config.optimizeDeps.include = config.optimizeDeps.include.filter((id) => !id.includes("@nuxtjs/mdc > "));
      });
    },
  ],

  hooks: {
    // The preview components glob every registry example, so each page with a preview would get a
    // prefetch link for all of them (about 1,300). Examples still load on demand.
    "build:manifest": (manifest) => {
      for (const chunk of Object.values(manifest)) {
        chunk.dynamicImports = chunk.dynamicImports?.filter((id) => !/\/registry\/ark-ui\/[^/]+\/examples\//.test(id));
      }
    },
  },

  css: ["~/assets/main.css"],

  build: {
    transpile: ["vue-sonner"],
  },

  nitro: {
    preset: "cloudflare-module",
    minify: true,
    cloudflare: {
      deployConfig: true,
      wrangler: {
        d1_databases: [
          {
            binding: "DB",
            database_name: "vuzeno-docs",
            // Set after: bunx wrangler d1 create vuzeno-docs
            database_id: "",
          },
        ],
      },
    },

    prerender: {
      crawlLinks: true,
      routes: ["/"],
      failOnError: false,
      autoSubfolderIndex: false,
      // SSR previews no longer Shiki/raw-load examples; safe to parallelize more.
      concurrency: 8,
    },
    rollupConfig: {
      maxParallelFileOps: 8,
    },
  },

  vite: {
    build: {
      sourcemap: false,
    },
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ["vue3-simple-icons", "@tanstack/vue-hotkeys", "@vueuse/core", "@lucide/vue", "cn"],
    },
  },

  content: {
    build: {
      markdown: {
        highlight: false,
      },
    },
    experimental: { sqliteConnector: "native" },
  },

  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
    },
  },

  shiki: {
    bundledLangs: ["ts", "vue", "md", "json", "bash", "html", "css"],
    defaultTheme: {
      light: "vesper",
      dark: "vesper",
    },
  },

  llms: {
    domain: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    full: {
      title: `${siteConfig.name} – Full Documentation`,
      description: siteConfig.description,
    },
    sections: [
      {
        title: "Contact",
        description: "Social networks",
        links: [
          {
            title: "Website",
            description: "Website",
            href: `${siteConfig.url}`,
          },
          {
            title: "GitHub",
            description: "GitHub repository",
            href: `${siteConfig.links.github}`,
          },
          {
            title: "X",
            description: "X account",
            href: `${siteConfig.links.x}`,
          },
        ],
      },
    ],
  },

  site: {
    url: siteConfig.url,
  },

  sitemap: {
    zeroRuntime: true,
  },

  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      script: [
        {
          innerHTML: getAppThemeFoucScript(),
          type: "text/javascript",
        },
      ],
      link: [
        { rel: "manifest", href: `${siteConfig.url}/site.webmanifest` },
        { rel: "icon", href: "/favicon.ico" },
      ],
      meta: [
        { name: "keywords", content: "Vue,Components,Ark UI,design system,registry" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Vuzeno" },
        { property: "og:image", content: siteConfig.ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:site", content: "@fontanaen11" },
        { name: "twitter:creator", content: "@fontanaen11" },
        { name: "twitter:image", content: siteConfig.ogImage },
        { property: "og:title", content: siteConfig.name },
        { property: "og:description", content: siteConfig.description },
        { name: "twitter:title", content: siteConfig.name },
        { name: "twitter:description", content: siteConfig.description },
      ],
    },
  },
});
