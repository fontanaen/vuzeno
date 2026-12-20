import { type Component, h } from "vue";
import { record } from "../../../tests/page/emitted";
import { PinInput } from "../index";

export const threeDigits = () => h(PinInput.Root, { onValueComplete: record("valueComplete") }, () => h(PinInput.Control, () => [0, 1, 2].map((index) => h(PinInput.Input as Component, { index }))));
