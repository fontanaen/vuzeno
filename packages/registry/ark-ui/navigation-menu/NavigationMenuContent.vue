<script setup lang="ts">
import { NavigationMenu, type NavigationMenuContentProps, useNavigationMenuContext } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuContentProps & { class?: HTMLAttributes["class"] }>();

const contentProps = reactiveOmit(props, "class");
const navigationMenu = useNavigationMenuContext();
</script>

<template>
  <NavigationMenu.Content
    v-bind="contentProps"
    :class="cn(
      'flex w-max max-w-[calc(100vw-2rem)] min-w-48 flex-col gap-0.5 p-1.5 text-popover-foreground outline-none',
      navigationMenu.isViewportRendered
        ? 'absolute top-0 left-0'
        : [
            'absolute z-50 rounded-xl border border-border bg-popover shadow-lg',
            'data-[orientation=horizontal]:start-0 data-[orientation=horizontal]:top-full data-[orientation=horizontal]:mt-2 data-[orientation=horizontal]:origin-top',
            'data-[orientation=vertical]:start-full data-[orientation=vertical]:top-0 data-[orientation=vertical]:ms-2 data-[orientation=vertical]:origin-top-left rtl:data-[orientation=vertical]:origin-top-right',
          ],
      props.class,
    )"
    data-slot="navigation-menu-content"
  >
    <slot />
  </NavigationMenu.Content>
</template>

<!-- Not scoped: with a viewport, Ark UI teleports the content, so it never receives the scope id. -->
<style>
[data-slot="navigation-menu-content"][data-state="open"] {
  animation: navigation-menu-content-scale-fade-in 150ms ease-out;
}

[data-slot="navigation-menu-content"][data-state="closed"] {
  animation: navigation-menu-content-scale-fade-out 100ms ease-in;
}

/* Panels share one position next to an indicator, so the previous one must not fade over the next. */
[data-slot="navigation-menu-list"]:has(> [data-slot="navigation-menu-indicator"]) [data-slot="navigation-menu-content"][data-state="closed"] {
  animation: none;
}

/* The viewport runs the open and close animations, its content only slides between items. */
[data-slot="navigation-menu-viewport"] [data-slot="navigation-menu-content"] {
  animation: none;
}

[data-slot="navigation-menu-viewport"] [data-slot="navigation-menu-content"][data-motion="from-start"] {
  animation: navigation-menu-content-from-start 250ms ease-out;
}

[data-slot="navigation-menu-viewport"] [data-slot="navigation-menu-content"][data-motion="from-end"] {
  animation: navigation-menu-content-from-end 250ms ease-out;
}

[data-slot="navigation-menu-viewport"] [data-slot="navigation-menu-content"][data-motion="to-start"] {
  animation: navigation-menu-content-to-start 250ms ease-out;
}

[data-slot="navigation-menu-viewport"] [data-slot="navigation-menu-content"][data-motion="to-end"] {
  animation: navigation-menu-content-to-end 250ms ease-out;
}

@keyframes navigation-menu-content-scale-fade-in {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes navigation-menu-content-scale-fade-out {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.96);
  }
}

@keyframes navigation-menu-content-from-start {
  from {
    opacity: 0;
    transform: translateX(-1.5rem);
  }
}

@keyframes navigation-menu-content-from-end {
  from {
    opacity: 0;
    transform: translateX(1.5rem);
  }
}

@keyframes navigation-menu-content-to-start {
  to {
    opacity: 0;
    transform: translateX(-1.5rem);
  }
}

@keyframes navigation-menu-content-to-end {
  to {
    opacity: 0;
    transform: translateX(1.5rem);
  }
}
</style>
