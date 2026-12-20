import { h } from "vue";
import { Skeleton } from "../index";

export const withClass = () => h(Skeleton, { class: "size-12" });
