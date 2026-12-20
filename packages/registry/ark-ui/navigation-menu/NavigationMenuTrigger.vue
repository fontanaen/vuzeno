<script setup lang="ts">
import { NavigationMenu, type NavigationMenuTriggerProps } from "@ark-ui/vue/navigation-menu";
import { ChevronDownIcon } from "@lucide/vue";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

// Vue casts absent boolean props to `false`, which would hide the `disabled` state of the item.
const props = withDefaults(defineProps<NavigationMenuTriggerProps & { class?: HTMLAttributes["class"] }>(), {
  disabled: undefined,
});

const triggerProps = reactiveOmit(props, "class");
</script>

<template>
  <NavigationMenu.Trigger
    v-bind="triggerProps"
    :class="cn(
      'group/navigation-menu-trigger inline-flex h-9 cursor-pointer items-center justify-center gap-1 rounded-md px-3',
      'text-sm font-medium whitespace-nowrap text-foreground select-none',
      'transition-colors duration-150',
      'hover:bg-accent hover:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground',
      'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring',
      'disabled:pointer-events-none disabled:opacity-50',
      'group-data-[orientation=vertical]/navigation-menu:w-full group-data-[orientation=vertical]/navigation-menu:justify-between',
      '[&_svg]:size-4 [&_svg]:shrink-0',
      props.class,
    )"
    data-slot="navigation-menu-trigger"
  >
    <slot />
    <ChevronDownIcon
      v-if="!props.asChild"
      :class="cn(
        'text-muted-foreground transition-transform duration-200',
        'group-data-[orientation=horizontal]/navigation-menu:group-data-[state=open]/navigation-menu-trigger:rotate-180',
        'group-data-[orientation=vertical]/navigation-menu:-rotate-90 rtl:group-data-[orientation=vertical]/navigation-menu:rotate-90',
      )"
      aria-hidden="true"
    />
  </NavigationMenu.Trigger>
</template>
