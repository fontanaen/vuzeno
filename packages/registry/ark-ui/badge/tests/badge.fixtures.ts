import { h } from "vue";
import { Badge } from "../index";

export const variants = () => [h(Badge, () => "Default"), h(Badge, { variant: "destructive", class: "px-10" }, () => "Error")];
