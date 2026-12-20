---
title: Navigation Menu
description: Vue navigation menu that groups site links into dropdown panels opened on hover, click or keyboard.
tag: new
links:
  api: https://ark-ui.com/vue/docs/components/navigation-menu
---

::component-preview
---
component: navigation-menu
name: basic
---
::

## Installation

Install from the Vuzeno registry:

::installation-tabs
---
command: shadcn-vue@latest add https://vuzeno.com/r/navigation-menu.json
exec: true
---
::

## Usage

```vue
<script setup lang="ts">
import { NavigationMenu } from "@/components/ui/navigation-menu";
</script>

<template>
  <NavigationMenu.Root>
    <NavigationMenu.List>
      <NavigationMenu.Item value="products">
        <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <NavigationMenu.Link href="/analytics">Analytics</NavigationMenu.Link>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="docs">
        <NavigationMenu.Link href="/docs">Documentation</NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
</template>
```

## Composition

```
NavigationMenu.Root
├── NavigationMenu.List
│   ├── NavigationMenu.Item
│   │   ├── NavigationMenu.Trigger
│   │   ├── NavigationMenu.ItemIndicator
│   │   └── NavigationMenu.Content
│   │       └── NavigationMenu.Link
│   └── NavigationMenu.Indicator
│       └── NavigationMenu.Arrow
└── NavigationMenu.ViewportPositioner
    └── NavigationMenu.Viewport
```

## Examples

### Viewport

Render `NavigationMenu.Viewport` to share one animated panel across the items. It resizes and follows the active trigger. Use the `align` prop of `NavigationMenu.ViewportPositioner` to line it up with the `start`, `center` or `end` of the trigger.

::component-preview
---
component: navigation-menu
name: viewport
---
::

### Current link

Pass the `current` prop to the link of the page the user is on. It sets `aria-current="page"` and a `data-current` attribute for styling.

::component-preview
---
component: navigation-menu
name: current-link
---
::

### Vertical

Set `orientation="vertical"` on the root to build a sidebar-style navigation. Panels open to the side.

::component-preview
---
component: navigation-menu
name: vertical
---
::

### Indicator

Render `NavigationMenu.Indicator` inside the list to underline the active trigger. It slides from one trigger to the next. For a static marker on each item, use `NavigationMenu.ItemIndicator` instead.

::component-preview
---
component: navigation-menu
name: indicator
---
::

### Controlled

Use `v-model:value` to control the open item. An empty string closes the menu.

::component-preview
---
component: navigation-menu
name: controlled
---
::

### Root Provider

An alternative way to control the navigation menu is to use the `RootProvider` component and the `useNavigationMenu` hook. This way you can access the state and methods from outside the component.

::component-preview
---
component: navigation-menu
name: root-provider
---
::

### Context

Access the navigation menu's state with `NavigationMenu.Context` or the `useNavigationMenuContext` hook:

::component-preview
---
component: navigation-menu
name: context
---
::

## Guides

### Router links

Use the `as-child` prop to render `NavigationMenu.Link` as your router's link component:

```vue
<NavigationMenu.Link as-child>
  <RouterLink to="/docs">Documentation</RouterLink>
</NavigationMenu.Link>
```

## API

See [Ark UI Navigation Menu docs](https://ark-ui.com/vue/docs/components/navigation-menu) for full props and examples.
