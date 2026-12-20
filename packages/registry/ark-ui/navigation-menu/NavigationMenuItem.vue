<script setup lang="ts">
import { NavigationMenu, type NavigationMenuItemProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuItemProps & { class?: HTMLAttributes["class"] }>();

const itemProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.Item
    v-bind="itemProps"
    :class="cn(
      'relative',
      'group-has-data-[slot=navigation-menu-indicator]/navigation-menu-list:static',
      props.class,
    )"
    data-slot="navigation-menu-item"
  >
    <slot />
  </NavigationMenu.Item>
</template>
