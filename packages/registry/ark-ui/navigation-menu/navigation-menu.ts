import NavigationMenuArrow from "./NavigationMenuArrow.vue";
import NavigationMenuContent from "./NavigationMenuContent.vue";
import NavigationMenuContext from "./NavigationMenuContext.vue";
import NavigationMenuIndicator from "./NavigationMenuIndicator.vue";
import NavigationMenuItem from "./NavigationMenuItem.vue";
import NavigationMenuItemIndicator from "./NavigationMenuItemIndicator.vue";
import NavigationMenuLink from "./NavigationMenuLink.vue";
import NavigationMenuList from "./NavigationMenuList.vue";
import NavigationMenuRoot from "./NavigationMenuRoot.vue";
import NavigationMenuRootProvider from "./NavigationMenuRootProvider.vue";
import NavigationMenuTrigger from "./NavigationMenuTrigger.vue";
import NavigationMenuViewport from "./NavigationMenuViewport.vue";
import NavigationMenuViewportPositioner from "./NavigationMenuViewportPositioner.vue";

export const NavigationMenu = {
  Arrow: NavigationMenuArrow,
  Content: NavigationMenuContent,
  Context: NavigationMenuContext,
  Indicator: NavigationMenuIndicator,
  Item: NavigationMenuItem,
  ItemIndicator: NavigationMenuItemIndicator,
  Link: NavigationMenuLink,
  List: NavigationMenuList,
  Root: NavigationMenuRoot,
  RootProvider: NavigationMenuRootProvider,
  Trigger: NavigationMenuTrigger,
  Viewport: NavigationMenuViewport,
  ViewportPositioner: NavigationMenuViewportPositioner,
} as const;
