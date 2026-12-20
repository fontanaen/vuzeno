<script setup lang="ts">
import { NavigationMenu, type NavigationMenuListProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuListProps & { class?: HTMLAttributes["class"] }>();

const listProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.List
    v-bind="listProps"
    :class="cn(
      'group/navigation-menu-list relative flex items-center gap-1',
      'data-[orientation=vertical]:min-w-44 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
      props.class,
    )"
    data-slot="navigation-menu-list"
  >
    <slot />
  </NavigationMenu.List>
</template>
