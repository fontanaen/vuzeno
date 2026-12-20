import { defineComponent, h, ref } from "vue";
import { PhoneField } from "../index";

export const vModel = defineComponent(() => {
  const phone = ref("");
  return () => [
    h(PhoneField.Root, { modelValue: phone.value, "onUpdate:modelValue": (value?: string) => (phone.value = value ?? ""), countryCode: "FR" }, () => h(PhoneField.Input, { placeholder: "Phone" })),
    h("output", phone.value),
  ];
});
