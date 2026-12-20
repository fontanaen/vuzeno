<script setup lang="ts">
import { ark } from "@ark-ui/vue";
import { type FieldInputProps, useFieldContext } from "@ark-ui/vue/field";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import { computed, type HTMLAttributes, mergeProps } from "vue";
import { type InputVariantsProps, inputVariants } from "../input";

// Vue's `autocomplete` union is too large for TypeScript to expand through `defineProps` (TS2590).
interface NativeInputProps {
  autocomplete?: string;
}

interface Props extends Omit<FieldInputProps, "size" | "autocomplete">, /* @vue-ignore */ NativeInputProps, InputVariantsProps {
  class?: HTMLAttributes["class"];
  defaultValue?: string | number;
}

const modelValue = defineModel<string | number>({ default: (props) => props.defaultValue! });

const props = defineProps<Props>();

// The template merges $attrs itself: an input listener that rewrites the text has to run before the model reads it.
defineOptions({ inheritAttrs: false });

const inputProps = reactiveOmit(props, "class", "size", "defaultValue");

const field = useFieldContext();

const delegatedProps = computed(() => {
  const context = field?.value.getInputProps();
  return {
    value: modelValue.value,
    ...context,
    ...inputProps,
  };
});
</script>

<template>
  <ark.input
    v-bind="mergeProps(delegatedProps, { 'data-slot': 'field-input' }, $attrs)"
    :class="cn(inputVariants({ size: props.size }), props.class)"
    @input="modelValue = ($event.target as HTMLInputElement).value"
  >
    <slot />
  </ark.input>
</template>
