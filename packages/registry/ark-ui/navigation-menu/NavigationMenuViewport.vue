<script setup lang="ts">
import { NavigationMenu, type NavigationMenuViewportProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuViewportProps & { class?: HTMLAttributes["class"] }>();

const viewportProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.Viewport
    v-bind="viewportProps"
    :class="cn(
      'pointer-events-auto relative box-content h-(--viewport-height) w-(--viewport-width) overflow-hidden',
      'rounded-xl border border-border bg-popover text-popover-foreground shadow-lg',
      'transition-[translate,width,height] duration-250 ease-out',
      'data-[orientation=horizontal]:mt-2.5 data-[orientation=horizontal]:origin-top data-[orientation=horizontal]:translate-x-(--viewport-x)',
      'data-[orientation=vertical]:ms-2.5 data-[orientation=vertical]:origin-left data-[orientation=vertical]:translate-y-(--viewport-y) rtl:data-[orientation=vertical]:origin-right',
      props.class,
    )"
    data-slot="navigation-menu-viewport"
  >
    <slot />
  </NavigationMenu.Viewport>
</template>

<style scoped>
[data-state="open"] {
  animation: navigation-menu-viewport-scale-fade-in 150ms ease-out;
}

[data-state="closed"] {
  animation: navigation-menu-viewport-scale-fade-out 100ms ease-in;
}

@keyframes navigation-menu-viewport-scale-fade-in {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes navigation-menu-viewport-scale-fade-out {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.96);
  }
}
</style>
