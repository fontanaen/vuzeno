<script setup lang="ts">
import { NavigationMenu } from "@vuzeno/registry/ui/navigation-menu";
</script>

<template>
  <div class="flex min-h-48 items-start">
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item value="home">
          <NavigationMenu.Link href="#home" current>Home</NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#analytics">Analytics</NavigationMenu.Link>
            <NavigationMenu.Link href="#commerce">Commerce</NavigationMenu.Link>
            <NavigationMenu.Link href="#payments">Payments</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="about">
          <NavigationMenu.Link href="#about">About</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  </div>
</template>
