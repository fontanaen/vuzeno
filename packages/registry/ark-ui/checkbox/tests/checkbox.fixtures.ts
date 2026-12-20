import { defineComponent, h, ref } from "vue";
import { Checkbox } from "../index";

export const vModel = defineComponent(() => {
  const checked = ref<boolean | "indeterminate">(false);
  return () => [
    h(Checkbox.Root, { checked: checked.value, "onUpdate:checked": (value: boolean | "indeterminate") => (checked.value = value) }, () => h(Checkbox.Label, () => "Terms")),
    h("output", String(checked.value)),
    h("button", { type: "button", onClick: () => (checked.value = false) }, "Reset"),
  ];
});
