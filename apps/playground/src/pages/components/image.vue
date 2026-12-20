<script setup lang="ts">
import { Carousel } from "@vuzeno/registry/ui/carousel";
import { Image, type ImageState } from "@vuzeno/registry/ui/image";
import { Button } from "@vuzeno/ui/components/button";
import { ButtonGroup } from "@vuzeno/ui/components/button-group";
import { Skeleton } from "@vuzeno/ui/components/skeleton";
import { ref } from "vue";

definePage({
  name: "components.image",
});

const states: ImageState[] = ["loading", "error", "success"];
const state = ref<ImageState>("loading");

const links = [229, 237, 28, 29, 10].map((id) => `https://picsum.photos/id/${id}/600/400`);
</script>

<template>
  <div class="space-y-12">
    <h1 class="text-3xl font-bold">Image</h1>

    <div class="flex flex-col gap-4">
      <h2 class="text-xl font-bold">Controlled state</h2>

      <ButtonGroup>
        <Button v-for="item in states" :key="item" size="sm" :variant="item === state ? 'default' : 'outline'" @click="state = item">
          {{ item }}
        </Button>
      </ButtonGroup>

      <Image.Root v-model:state="state">
        <Image.Source class="aspect-video w-72 rounded-md object-cover" :src="links[0]" alt="Landscape" />

        <Image.Loading>
          <Skeleton class="aspect-video w-72" />
        </Image.Loading>

        <Image.Error>
          <div class="flex aspect-video w-72 items-center justify-center rounded-md bg-destructive/10 text-sm text-destructive">
            Failed to load image.
          </div>
        </Image.Error>
      </Image.Root>
    </div>

    <div class="flex flex-col gap-4">
      <h2 class="text-xl font-bold">Image + Carousel</h2>

      <Carousel.Root :slide-count="links.length">
        <Carousel.ItemGroup>
          <Carousel.Item v-for="(link, index) in links" :key="link" :index="index">
            <Image.Root>
              <Image.Source class="aspect-video w-full rounded-md object-cover" :src="link" :alt="`Slide ${index + 1}`" />

              <Image.Loading>
                <Skeleton class="aspect-video w-full" />
              </Image.Loading>
            </Image.Root>
          </Carousel.Item>
        </Carousel.ItemGroup>

        <Carousel.Control>
          <Carousel.PrevTrigger />
          <Carousel.IndicatorGroup>
            <Carousel.Indicator v-for="(link, index) in links" :key="link" :index="index" :aria-label="`Go to slide ${index + 1}`" />
          </Carousel.IndicatorGroup>
          <Carousel.NextTrigger />
        </Carousel.Control>
      </Carousel.Root>
    </div>
  </div>
</template>
