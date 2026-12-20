import { vuePlugin } from "./vue-plugin";

// Lets the server rendering tests import `.vue` files.
Bun.plugin(vuePlugin({ ssr: true }));
