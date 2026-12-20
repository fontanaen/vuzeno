<script setup lang="ts">
import { NavigationMenu } from "@ark-ui/vue/navigation-menu";
</script>

<template>
  <NavigationMenu.Context v-slot="context">
    <slot v-bind="context" />
  </NavigationMenu.Context>
</template>
