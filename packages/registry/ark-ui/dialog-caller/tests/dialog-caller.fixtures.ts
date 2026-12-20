import { h } from "vue";
import Basic from "../examples/basic.vue";
import { DialogCaller } from "../index";

export const withHost = () => [h(Basic), h(DialogCaller.Host)];
