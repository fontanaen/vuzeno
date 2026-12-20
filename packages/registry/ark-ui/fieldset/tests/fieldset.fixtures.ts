import { type Component, h } from "vue";
import { Field } from "../../field";
import { Fieldset } from "../index";

export const disabled = () => h(Fieldset.Root, { disabled: true }, () => [h(Fieldset.Legend, () => "Contact"), h(Field.Root, () => [h(Field.Label, () => "Name"), h(Field.Input as Component)])]);
