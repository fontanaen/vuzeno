<script setup lang="ts">
import { parseColor } from "@ark-ui/vue";
import { CheckIcon, PipetteIcon } from "@lucide/vue";
import { ColorPicker } from "@vuzeno/registry/ui/color-picker";
import { Separator } from "@vuzeno/ui/components/separator";
import { shallowRef } from "vue";

definePage({
  name: "components.color-picker",
});

const history = ["#56d799", "#fa5454", "#feb400"];

const color = shallowRef(parseColor("#56d799"));
</script>

<template>
  <ColorPicker.Root v-model="color">
    <ColorPicker.Label>Color</ColorPicker.Label>

    <ColorPicker.Control>
      <ColorPicker.Trigger class="size-9 border border-input rounded-lg flex items-center justify-center">
        <ColorPicker.ValueSwatch class="rounded-sm" />
      </ColorPicker.Trigger>
      <ColorPicker.ChannelInput channel="hex" />
    </ColorPicker.Control>

    <ColorPicker.Content>
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <ColorPicker.ValueSwatch class="size-10 rounded-md" />
          <div class="flex flex-col">
            <span class="text-sm font-medium">Color</span>
            <span class="text-xs text-muted-foreground">{{ color.toString("hex") }}</span>
          </div>
        </div>

        <ColorPicker.EyeDropperTrigger>
          <PipetteIcon />
        </ColorPicker.EyeDropperTrigger>
      </div>

      <ColorPicker.Area>
        <ColorPicker.AreaBackground />
        <ColorPicker.AreaThumb />
      </ColorPicker.Area>

      <div class="text-xs text-muted-foreground">Hue</div>
      <ColorPicker.ChannelSlider channel="hue">
        <ColorPicker.ChannelSliderTrack />
        <ColorPicker.ChannelSliderThumb />
      </ColorPicker.ChannelSlider>

      <div class="text-xs text-muted-foreground">Alpha</div>
      <ColorPicker.ChannelSlider channel="alpha">
        <ColorPicker.TransparencyGrid />
        <ColorPicker.ChannelSliderTrack />
        <ColorPicker.ChannelSliderThumb />
      </ColorPicker.ChannelSlider>

      <ColorPicker.FormatSelect />

      <ColorPicker.View format="hsla" class="flex-row">
        <ColorPicker.ChannelInput channel="hue" />
        <ColorPicker.ChannelInput channel="saturation" />
        <ColorPicker.ChannelInput channel="lightness" />
      </ColorPicker.View>
      <ColorPicker.View format="hsba" class="flex-row">
        <ColorPicker.ChannelInput channel="hue" />
        <ColorPicker.ChannelInput channel="saturation" />
        <ColorPicker.ChannelInput channel="brightness" />
      </ColorPicker.View>
      <ColorPicker.View format="rgba" class="flex-row">
        <ColorPicker.ChannelInput channel="red" />
        <ColorPicker.ChannelInput channel="green" />
        <ColorPicker.ChannelInput channel="blue" />
      </ColorPicker.View>

      <Separator orientation="horizontal" />

      <div class="text-xs text-muted-foreground">Last colors</div>
      <ColorPicker.SwatchGroup>
        <ColorPicker.SwatchTrigger v-for="swatch in history" :key="swatch" :value="swatch">
          <ColorPicker.Swatch :value="swatch">
            <ColorPicker.SwatchIndicator>
              <CheckIcon />
            </ColorPicker.SwatchIndicator>
          </ColorPicker.Swatch>
        </ColorPicker.SwatchTrigger>
      </ColorPicker.SwatchGroup>
    </ColorPicker.Content>
  </ColorPicker.Root>
</template>
