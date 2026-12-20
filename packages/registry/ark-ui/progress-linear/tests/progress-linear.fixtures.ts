import { h } from "vue";
import { ProgressLinear } from "../index";

export const quarter = () => h(ProgressLinear.Root, { modelValue: 25, class: "w-100" }, () => h(ProgressLinear.Track));
