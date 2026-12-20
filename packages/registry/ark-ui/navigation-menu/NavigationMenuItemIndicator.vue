<script setup lang="ts">
import { NavigationMenu, type NavigationMenuItemIndicatorProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuItemIndicatorProps & { class?: HTMLAttributes["class"] }>();

const indicatorProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.ItemIndicator
    v-bind="indicatorProps"
    :class="cn(
      'absolute rounded-full bg-primary',
      'data-[orientation=horizontal]:inset-x-3 data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:h-0.5',
      'data-[orientation=vertical]:inset-y-2 data-[orientation=vertical]:start-0 data-[orientation=vertical]:w-0.5',
      props.class,
    )"
    data-slot="navigation-menu-item-indicator"
  >
    <slot />
  </NavigationMenu.ItemIndicator>
</template>
