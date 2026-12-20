declare module "virtual:modules" {
  import type { Component } from "vue";

  export const examples: Record<string, () => Promise<{ default: Component }>>;
  export const fixtures: Record<string, () => Promise<Record<string, Component>>>;
}

declare module "*.css";
