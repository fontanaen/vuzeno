<script setup lang="ts">
import { Tour } from "@ark-ui/vue/tour";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();
</script>

<template>
  <Tour.Backdrop
    :class="cn(
      '[--tour-z-index:50] z-[calc(var(--tour-z-index)+var(--tour-layer))] bg-black/50',
      props.class,
    )"
    data-slot="tour-backdrop"
  >
    <slot />
  </Tour.Backdrop>
</template>
