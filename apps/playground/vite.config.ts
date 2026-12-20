import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import Vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import VueRouter from "vue-router/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [VueRouter({ dts: "src/route-map.d.ts" }), Vue(), tailwindcss()],
  // Pages are lazy-loaded through a virtual module, so Vite cannot discover their dependencies from index.html.
  optimizeDeps: {
    entries: ["index.html", "src/pages/**/*.vue"],
  },
  resolve: {
    alias: {
      "@/lib/utils": path.resolve(import.meta.dirname, "../../packages/ui/src/lib/utils.ts"),
      "@/components/ui": path.resolve(import.meta.dirname, "../../packages/ui/src/components"),
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
