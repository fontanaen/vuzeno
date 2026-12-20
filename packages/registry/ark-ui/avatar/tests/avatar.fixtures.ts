import { h } from "vue";
import { Avatar } from "../index";

export const withoutImage = () => h(Avatar.Root, () => h(Avatar.Fallback, () => "ZN"));
