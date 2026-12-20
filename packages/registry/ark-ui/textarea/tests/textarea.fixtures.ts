import { defineComponent, h, ref } from "vue";
import { Textarea } from "../index";

export const vModel = defineComponent(() => {
  const value = ref<string | number>("One");
  return () => [h(Textarea, { modelValue: value.value, "onUpdate:modelValue": (next?: string | number) => (value.value = next ?? "") }), h("output", value.value)];
});
