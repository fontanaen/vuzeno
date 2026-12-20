import { h } from "vue";
import { NavigationMenu } from "../index";

const item = (value: string, label: string, links: string[], disabled?: boolean) =>
  h(NavigationMenu.Item, { value, disabled }, () => [h(NavigationMenu.Trigger, () => label), h(NavigationMenu.Content, () => links.map((link) => h(NavigationMenu.Link, { href: `#${link.toLowerCase()}` }, () => link)))]);

export const disabledItem = () => h(NavigationMenu.Root, () => h(NavigationMenu.List, () => [item("products", "Products", ["Analytics"]), item("resources", "Resources", ["Blog"], true)]));

export const staysOpen = () =>
  h(NavigationMenu.Root, () =>
    h(NavigationMenu.List, () =>
      h(NavigationMenu.Item, { value: "products" }, () => [
        h(NavigationMenu.Trigger, () => "Products"),
        h(NavigationMenu.Content, () => h(NavigationMenu.Link, { href: "#analytics", closeOnClick: false }, () => "Analytics")),
      ]),
    ),
  );
