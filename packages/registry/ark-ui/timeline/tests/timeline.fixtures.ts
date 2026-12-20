import { h } from "vue";
import { Timeline } from "../index";

export const twoEntries = () => h(Timeline.Root, () => ["Opened", "Merged"].map((title) => h(Timeline.Item, { key: title }, () => title)));
