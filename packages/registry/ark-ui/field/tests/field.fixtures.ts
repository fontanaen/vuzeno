import { type Component, h } from "vue";
import { Field } from "../index";

export const invalid = () => h(Field.Root, { invalid: true }, () => [h(Field.Label, () => "Email"), h(Field.Input as Component), h(Field.ErrorText, () => "Required")]);
