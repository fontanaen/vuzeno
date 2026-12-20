<script setup lang="ts">
import { useForwardProps } from "@ark-ui/vue";
import { Menu, type MenuRadioItemProps } from "@ark-ui/vue/menu";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";
import { RadioGroup } from "../radio-group";

const props = defineProps<MenuRadioItemProps & { class?: HTMLAttributes["class"] }>();

const delegatedProps = reactiveOmit(props, "class");
const forwarded = useForwardProps(delegatedProps);
</script>

<template>
  <Menu.RadioItem
    v-bind="forwarded"
    :class="cn(
      'flex items-center gap-2 rounded-sm p-2 text-sm leading-5 outline-none select-none',
      'data-highlighted:bg-muted',
      'data-[state=checked]:text-primary',
      'data-disabled:text-muted-foreground data-disabled:opacity-50',
      props.class,
    )"
    data-slot="menu-radio-item"
  >
    <RadioGroup.Item :value="value">
      <RadioGroup.ItemControl class="size-4 **:[&_svg]:size-3" />
    </RadioGroup.Item>
    <slot />
  </Menu.RadioItem>
</template>
