<script setup lang="ts">
import { Moon, Sun } from "@lucide/vue";
import { Button } from "@vuzeno/ui/components/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@vuzeno/ui/components/sidebar";
import { Toaster } from "@vuzeno/ui/components/sonner";
import { RouterLink } from "vue-router";
import { useTheme } from "./composables/useDark";

const { isDark, toggleDark } = useTheme();

const navItems = [
  { label: "Autocomplete", to: { name: "components.autocomplete" } },
  { label: "Color Picker", to: { name: "components.color-picker" } },
  { label: "Filters", to: { name: "components.filters" } },
  { label: "Image", to: { name: "components.image" } },
  { label: "Phone Field", to: { name: "components.phone-field" } },
  { label: "Resize Motion", to: { name: "components.resize-motion" } },
  { label: "Date Input", to: { name: "components.date-input" } },
  { label: "Password Input", to: { name: "components.password-input" } },
  { label: "Action Sheet", to: { name: "components.action-sheet" } },
  { label: "Menu", to: { name: "components.menu" } },
] as const;
</script>

<template>
  <SidebarProvider>
    <Sidebar>
      <SidebarHeader>
        <div class="flex items-center gap-2 px-2 py-2">
          <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span class="text-sm font-semibold">V</span>
          </div>
          <div class="flex flex-col">
            <span class="text-sm font-semibold">Vuzeno UI</span>
            <span class="text-xs text-muted-foreground">Playground</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Components</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem v-for="item in navItems" :key="item.label">
                <SidebarMenuButton as-child>
                  <RouterLink :to="item.to">{{ item.label }}</RouterLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div class="px-2 py-2 text-xs text-muted-foreground">
          © 2024 Vuzeno UI
        </div>
      </SidebarFooter>
    </Sidebar>
    <SidebarInset>
      <header class="flex h-16 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger />
        <div class="flex-1">
          <h1 class="text-lg font-semibold">Playground</h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          @click="toggleDark()"
          aria-label="Toggle dark mode"
        >
          <Sun v-if="isDark" class="size-4" />
          <Moon v-else class="size-4" />
        </Button>
      </header>
      <main class="flex-1 overflow-auto p-4">
        <div class="mx-auto max-w-4xl space-y-6">
          <RouterView />
        </div>
      </main>
    </SidebarInset>

    <Teleport to="body">
      <Toaster class="pointer-events-auto" style="top: 4rem !important" position="top-center" />
    </Teleport>
  </SidebarProvider>
</template>
