<script setup lang="ts">
import { NavigationMenu, type NavigationMenuArrowProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuArrowProps & { class?: HTMLAttributes["class"] }>();

const arrowProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.Arrow
    v-bind="arrowProps"
    :class="cn(
      'size-3 shrink-0 rotate-45 border-border bg-popover',
      'data-[orientation=horizontal]:translate-y-1/2 data-[orientation=horizontal]:rounded-tl-[3px] data-[orientation=horizontal]:border-t data-[orientation=horizontal]:border-l',
      'data-[orientation=vertical]:translate-x-1/2 data-[orientation=vertical]:rounded-bl-[3px] data-[orientation=vertical]:border-b data-[orientation=vertical]:border-l',
      'rtl:data-[orientation=vertical]:-translate-x-1/2 rtl:data-[orientation=vertical]:rotate-225',
      props.class,
    )"
    data-slot="navigation-menu-arrow"
  >
    <slot />
  </NavigationMenu.Arrow>
</template>
