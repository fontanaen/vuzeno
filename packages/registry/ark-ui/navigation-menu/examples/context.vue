<script setup lang="ts">
import { NavigationMenu } from "@vuzeno/registry/ui/navigation-menu";
</script>

<template>
  <div class="flex min-h-60 items-start">
    <NavigationMenu.Root class="flex flex-col items-center gap-4">
      <NavigationMenu.Context v-slot="context">
        <output class="text-sm text-muted-foreground">Open: {{ context.value || "none" }}</output>
      </NavigationMenu.Context>
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#analytics">Analytics</NavigationMenu.Link>
            <NavigationMenu.Link href="#commerce">Commerce</NavigationMenu.Link>
            <NavigationMenu.Link href="#payments">Payments</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="resources">
          <NavigationMenu.Trigger>Resources</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#blog">Blog</NavigationMenu.Link>
            <NavigationMenu.Link href="#changelog">Changelog</NavigationMenu.Link>
            <NavigationMenu.Link href="#support">Support</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="docs">
          <NavigationMenu.Link href="#docs">Documentation</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  </div>
</template>
