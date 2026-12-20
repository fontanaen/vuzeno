import { defineComponent, h, ref } from "vue";
import { record } from "../../../tests/page/emitted";
import { Button } from "../index";

export const canBeDisabled = defineComponent(() => {
  const disabled = ref(false);
  return () => [h(Button, { onClick: record("click"), disabled: disabled.value }, () => "Save"), h("button", { type: "button", onClick: () => (disabled.value = true) }, "Disable")];
});

export const withClass = () => h(Button, { size: "lg", class: "h-20" }, () => "Save");

export const asChild = () => h(Button, { asChild: true }, () => h("a", { href: "/docs" }, "Docs"));
