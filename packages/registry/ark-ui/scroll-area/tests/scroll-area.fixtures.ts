import { h } from "vue";
import { ScrollArea } from "../index";

export const tallContent = () => h(ScrollArea.Root, { class: "h-40 w-40" }, () => h("div", { style: "height: 1000px" }, "Content"));
