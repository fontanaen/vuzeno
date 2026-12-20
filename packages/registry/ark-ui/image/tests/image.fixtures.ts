import { h } from "vue";
import { record } from "../../../tests/page/emitted";
import { Image } from "../index";

export const remote = () => h(Image.Root, { onStateChange: record("stateChange") }, () => [h(Image.Source, { src: "https://example.com/photo.png", alt: "Photo" }), h(Image.Loading, () => "Loading")]);

export const broken = () => h(Image.Root, () => [h(Image.Source, { src: "data:image/png;base64,broken", alt: "Photo" }), h(Image.Error, () => "Failed")]);
