<script setup lang="ts">
import { NavigationMenu, type NavigationMenuRootProviderProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuRootProviderProps & { class?: HTMLAttributes["class"] }>();

const providerProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.RootProvider
    v-bind="providerProps"
    :class="cn(
      'group/navigation-menu relative w-max max-w-full',
      props.class,
    )"
    data-slot="navigation-menu-root-provider"
  >
    <slot />
  </NavigationMenu.RootProvider>
</template>
