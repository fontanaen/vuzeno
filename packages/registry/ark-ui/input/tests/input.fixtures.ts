import { defineComponent, h, ref } from "vue";
import { record } from "../../../tests/page/emitted";
import { Input } from "../index";

// An event cannot leave the page, so only the fact that it was emitted is recorded.
export const withValue = () => h(Input, { modelValue: "Ada", onInput: () => record("input")(), class: "h-20" });

export const vModel = () => h(Input, { modelValue: "Ada", "onUpdate:modelValue": record("update:modelValue") });

export const clearable = defineComponent(() => {
  const name = ref<string | number | undefined>("Ada");
  return () => [
    h(Input, { modelValue: name.value, "onUpdate:modelValue": (value?: string | number) => (name.value = value) }),
    h("output", name.value),
    h("button", { type: "button", onClick: () => (name.value = undefined) }, "Clear"),
  ];
});

export const uncontrolled = defineComponent(() => {
  const size = ref<"sm" | "lg">("sm");
  return () => [h(Input, { defaultValue: "Ada", size: size.value, "data-size": size.value }), h("button", { type: "button", onClick: () => (size.value = "lg") }, "Enlarge")];
});

/** Its own listener removes everything but digits. */
export const digits = () =>
  h(Input, {
    modelValue: "12",
    "onUpdate:modelValue": record("update:modelValue"),
    onInput: (event: Event) => {
      const input = event.target as HTMLInputElement;
      input.value = input.value.replace(/\D/g, "");
    },
  });
