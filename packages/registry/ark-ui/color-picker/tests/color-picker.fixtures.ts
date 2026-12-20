import { h } from "vue";
import { ColorPicker } from "../index";

const value = "rgba(255, 0, 0, 0.5)";

export const swatches = () => h(ColorPicker.Root, () => [h(ColorPicker.Swatch, { value, "data-testid": "default" }), h(ColorPicker.Swatch, { value, "data-testid": "opaque", respectAlpha: false })]);
