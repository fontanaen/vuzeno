<script setup lang="ts">
import { NavigationMenu, type NavigationMenuLinkProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

// Vue casts absent boolean props to `false`, which would turn off Ark UI's default of `true`.
const props = withDefaults(defineProps<NavigationMenuLinkProps & { class?: HTMLAttributes["class"] }>(), {
  closeOnClick: undefined,
});

const linkProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.Link
    v-bind="linkProps"
    :class="cn(
      'flex min-h-9 items-center gap-2 rounded-md px-3 py-2',
      'text-sm font-medium text-foreground no-underline select-none',
      'transition-colors duration-150',
      'hover:bg-accent hover:text-accent-foreground',
      'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring',
      'data-current:bg-accent data-current:text-accent-foreground',
      'in-data-[slot=navigation-menu-content]:font-normal',
      '[&_svg]:size-4 [&_svg]:shrink-0',
      props.class,
    )"
    data-slot="navigation-menu-link"
  >
    <slot />
  </NavigationMenu.Link>
</template>
