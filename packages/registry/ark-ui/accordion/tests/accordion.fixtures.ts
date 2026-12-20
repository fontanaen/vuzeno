import { h } from "vue";
import { Accordion } from "../index";

const item = (value: string, props = {}) => h(Accordion.Item, { value, ...props }, () => h(Accordion.ItemTrigger, () => value));

export const disabled = () => h(Accordion.Root, { disabled: true }, () => [item("First"), item("Second", { disabled: false })]);
