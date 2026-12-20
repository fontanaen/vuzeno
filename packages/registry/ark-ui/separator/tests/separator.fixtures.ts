import { h } from "vue";
import { Separator } from "../index";

export const vertical = () => h("div", { class: "flex h-40 w-40" }, h(Separator, { orientation: "vertical" }));
