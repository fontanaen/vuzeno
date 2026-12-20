<script setup lang="ts">
import { useForwardProps } from "@ark-ui/vue";
import { ColorPicker, type ColorPickerSwatchProps } from "@ark-ui/vue/color-picker";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<ColorPickerSwatchProps & { class?: HTMLAttributes["class"] }>();

const delegatedProps = reactiveOmit(props, "class");
const forwarded = useForwardProps(delegatedProps);
</script>

<template>
  <ColorPicker.Swatch
    v-bind="forwarded"
    :class="cn(
      'relative grid size-6 shrink-0 place-items-center overflow-hidden rounded-md',
      props.class,
    )"
    data-slot="color-picker-swatch"
  >
    <slot />
  </ColorPicker.Swatch>
</template>
