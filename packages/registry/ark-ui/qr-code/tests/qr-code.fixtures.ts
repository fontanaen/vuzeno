import { defineComponent, h, ref } from "vue";
import { QrCode } from "../index";

export const canChange = defineComponent(() => {
  const value = ref("one");
  return () => [h(QrCode.Root, { modelValue: value.value }, () => h(QrCode.Frame, () => h(QrCode.Pattern))), h("button", { type: "button", onClick: () => (value.value = "two") }, "Change")];
});
