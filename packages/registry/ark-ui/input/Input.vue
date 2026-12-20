<script setup lang="ts">
import { ark } from "@ark-ui/vue";
import { type FieldInputProps, useFieldContext } from "@ark-ui/vue/field";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import { computed, type HTMLAttributes } from "vue";
import { type InputVariantsProps, inputVariants } from "../input";

// Vue's `autocomplete` union is too large for TypeScript to expand through `defineProps` (TS2590).
interface NativeInputProps {
  autocomplete?: string;
}

interface Props extends Omit<FieldInputProps, "size" | "autocomplete">, /* @vue-ignore */ NativeInputProps, InputVariantsProps {
  class?: HTMLAttributes["class"];
  modelValue?: string | number;
  defaultValue?: string | number;
}

const props = defineProps<Props>();
const emits = defineEmits<(e: "update:modelValue", payload: string | number) => void>();

const inputProps = reactiveOmit(props, "class", "size", "modelValue", "defaultValue");

const field = useFieldContext();

const delegatedProps = computed(() => {
  const context = field?.value.getInputProps();
  return {
    value: props.modelValue ?? props.defaultValue,
    ...context,
    ...inputProps,
  };
});
</script>

<template>
  <ark.input
    v-bind="delegatedProps"
    :class="cn(inputVariants({ size: props.size }), props.class)"
    data-slot="field-input"
  >
    <slot />
  </ark.input>
</template>
