import { h } from "vue";
import { record } from "../../../tests/page/emitted";
import { Input } from "../index";

// An event cannot leave the page, so only the fact that it was emitted is recorded.
export const withValue = () => h(Input, { modelValue: "Ada", onInput: () => record("input")(), class: "h-20" });

export const vModel = () => h(Input, { modelValue: "Ada", "onUpdate:modelValue": record("update:modelValue") });
