<script setup lang="ts">
import { NavigationMenu, type NavigationMenuIndicatorProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuIndicatorProps & { class?: HTMLAttributes["class"] }>();

const indicatorProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.Indicator
    v-bind="indicatorProps"
    :class="cn(
      'pointer-events-none rounded-full bg-primary',
      'transition-[translate,width,height] duration-200 ease-out',
      'data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:left-0 data-[orientation=horizontal]:h-0.5',
      'data-[orientation=horizontal]:w-(--trigger-width) data-[orientation=horizontal]:translate-x-(--trigger-x)',
      'data-[orientation=vertical]:start-0 data-[orientation=vertical]:top-0 data-[orientation=vertical]:w-0.5',
      'data-[orientation=vertical]:h-(--trigger-height) data-[orientation=vertical]:translate-y-(--trigger-y)',
      'has-data-[slot=navigation-menu-arrow]:z-[51] has-data-[slot=navigation-menu-arrow]:flex has-data-[slot=navigation-menu-arrow]:overflow-hidden',
      'has-data-[slot=navigation-menu-arrow]:rounded-none has-data-[slot=navigation-menu-arrow]:bg-transparent',
      'has-data-[slot=navigation-menu-arrow]:data-[orientation=horizontal]:-bottom-[11px] has-data-[slot=navigation-menu-arrow]:data-[orientation=horizontal]:h-2.5',
      'has-data-[slot=navigation-menu-arrow]:data-[orientation=horizontal]:items-end has-data-[slot=navigation-menu-arrow]:data-[orientation=horizontal]:justify-center',
      'has-data-[slot=navigation-menu-arrow]:data-[orientation=vertical]:start-[calc(100%+1px)] has-data-[slot=navigation-menu-arrow]:data-[orientation=vertical]:w-2.5',
      'has-data-[slot=navigation-menu-arrow]:data-[orientation=vertical]:items-center has-data-[slot=navigation-menu-arrow]:data-[orientation=vertical]:justify-end',
      props.class,
    )"
    data-slot="navigation-menu-indicator"
  >
    <slot />
  </NavigationMenu.Indicator>
</template>

<style scoped>
[data-state="open"] {
  animation: navigation-menu-indicator-fade-in 150ms ease-out;
}

[data-state="closed"] {
  animation: navigation-menu-indicator-fade-out 100ms ease-in;
}

@keyframes navigation-menu-indicator-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes navigation-menu-indicator-fade-out {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
</style>
