import { h } from "vue";
import { record } from "../../../tests/page/emitted";
import { Menu } from "../index";

export const twoItems = () =>
  h(Menu.Root, { onSelect: record("select") }, () => [h(Menu.Trigger, () => "File"), h(Menu.Content, () => [h(Menu.Item, { value: "new" }, () => "New"), h(Menu.Item, { value: "open" }, () => "Open")])]);

export const staysOpen = () => h(Menu.Root, { onSelect: record("select") }, () => [h(Menu.Trigger, () => "File"), h(Menu.Content, () => h(Menu.Item, { value: "new", closeOnSelect: false }, () => "New"))]);
