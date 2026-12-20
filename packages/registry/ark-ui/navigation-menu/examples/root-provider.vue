<script setup lang="ts">
import { NavigationMenu, useNavigationMenu } from "@vuzeno/registry/ui/navigation-menu";

const navigationMenu = useNavigationMenu();
</script>

<template>
  <div class="flex min-h-60 flex-col items-center gap-4">
    <output class="text-sm text-muted-foreground">Open: {{ navigationMenu.value || "none" }}</output>
    <NavigationMenu.RootProvider :value="navigationMenu">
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
    </NavigationMenu.RootProvider>
  </div>
</template>
