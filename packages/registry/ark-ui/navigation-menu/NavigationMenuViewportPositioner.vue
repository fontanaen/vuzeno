<script setup lang="ts">
import { NavigationMenu, type NavigationMenuViewportPositionerProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuViewportPositionerProps & { class?: HTMLAttributes["class"] }>();

const positionerProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.ViewportPositioner
    v-bind="positionerProps"
    :class="cn(
      'pointer-events-none absolute z-50',
      'data-[orientation=horizontal]:top-full data-[orientation=horizontal]:left-0',
      'data-[orientation=vertical]:start-full data-[orientation=vertical]:top-0',
      props.class,
    )"
    data-slot="navigation-menu-viewport-positioner"
  >
    <slot />
  </NavigationMenu.ViewportPositioner>
</template>
