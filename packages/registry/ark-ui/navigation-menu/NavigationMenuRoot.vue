<script setup lang="ts">
import { useForwardPropsEmits } from "@ark-ui/vue";
import { NavigationMenu, type NavigationMenuRootEmits, type NavigationMenuRootProps } from "@ark-ui/vue/navigation-menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<NavigationMenuRootProps & { class?: HTMLAttributes["class"] }>();
const emits = defineEmits<NavigationMenuRootEmits>();

const delegatedProps = reactiveOmit(props, "class");
const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <NavigationMenu.Root
    v-bind="forwarded"
    :class="cn('group/navigation-menu relative w-max max-w-full', props.class)"
    data-slot="navigation-menu"
  >
    <slot />
  </NavigationMenu.Root>
</template>
