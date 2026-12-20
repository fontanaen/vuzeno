<script setup lang="ts">
import { AccessibilityIcon, ClapperboardIcon, LayersIcon, ListChecksIcon, PaletteIcon, RocketIcon } from "@lucide/vue";
import { NavigationMenu } from "@vuzeno/registry/ui/navigation-menu";

const overviewLinks = [
  { href: "#quick-start", title: "Quick Start", description: "Install and assemble", icon: RocketIcon },
  { href: "#styling", title: "Styling", description: "Themes and utilities", icon: PaletteIcon },
  { href: "#accessibility", title: "Accessibility", description: "Keyboard and ARIA support", icon: AccessibilityIcon },
  { href: "#composition", title: "Composition", description: "Replace and compose parts", icon: LayersIcon },
];

const guideLinks = [
  { href: "#animation", title: "Animation", description: "CSS or JavaScript", icon: ClapperboardIcon },
  { href: "#forms", title: "Forms", description: "Native and library forms", icon: ListChecksIcon },
];
</script>

<template>
  <div class="flex min-h-72 items-start sm:min-h-52">
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item value="overview">
          <NavigationMenu.Trigger>Overview</NavigationMenu.Trigger>
          <NavigationMenu.Content class="grid sm:grid-cols-2">
            <NavigationMenu.Link
              v-for="link in overviewLinks"
              :key="link.href"
              :href="link.href"
              class="items-start"
            >
              <component :is="link.icon" class="mt-0.5 text-primary" />
              <span class="flex flex-col">
                <span class="font-medium">{{ link.title }}</span>
                <span class="text-muted-foreground">{{ link.description }}</span>
              </span>
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="guides">
          <NavigationMenu.Trigger>Guides</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link
              v-for="link in guideLinks"
              :key="link.href"
              :href="link.href"
              class="items-start"
            >
              <component :is="link.icon" class="mt-0.5 text-primary" />
              <span class="flex flex-col">
                <span class="font-medium">{{ link.title }}</span>
                <span class="text-muted-foreground">{{ link.description }}</span>
              </span>
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="docs">
          <NavigationMenu.Link href="#docs">Documentation</NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Indicator>
          <NavigationMenu.Arrow />
        </NavigationMenu.Indicator>
      </NavigationMenu.List>

      <NavigationMenu.ViewportPositioner align="start">
        <NavigationMenu.Viewport />
      </NavigationMenu.ViewportPositioner>
    </NavigationMenu.Root>
  </div>
</template>
