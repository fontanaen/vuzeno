<script setup lang="ts">
import { BanIcon, DiscIcon, EllipsisIcon, HeartIcon, ListMusicIcon, ListPlusIcon, MicVocalIcon, PlayIcon, PlusCircleIcon, RadioIcon, Share2Icon, ShuffleIcon, UserIcon } from "@lucide/vue";
import { Menu } from "@vuzeno/registry/ui/menu";
import { Button } from "@vuzeno/ui/components/button";
import { toast } from "vue-sonner";

definePage({
  name: "components.menu",
});

const album = {
  title: "Menu",
  artist: "Zeno",
  year: 2026,
  cover: "https://github.com/fontanaen.png",
};

const tracks = [
  { number: 1, title: "Menu", duration: "3:42", plays: "12,453,891" },
  { number: 2, title: "Menu Trigger", duration: "4:18", plays: "8,921,004" },
  { number: 3, title: "Menu Content", duration: "3:55", plays: "15,302,776" },
  { number: 4, title: "Menu Group", duration: "5:02", plays: "6,104,332" },
  { number: 5, title: "Menu Item", duration: "3:29", plays: "9,712,558" },
  { number: 6, title: "Menu Sub", duration: "4:37", plays: "11,088,210" },
  { number: 7, title: "Menu Sub Trigger", duration: "3:51", plays: "4,556,901" },
  { number: 8, title: "Menu Sub Content", duration: "4:12", plays: "7,233,119" },
];

const playlists = [{ name: "Chill Vibes" }, { name: "Late Night" }, { name: "Workout Mix" }];

function addToPlaylist(playlist: string) {
  toast("Added to playlist: " + playlist);
}
</script>

<template>
  <div class="max-w-sm mx-auto pb-24 pt-16 px-2">
    <!-- Album Header -->
    <div class="flex flex-col items-center text-center mb-6">
      <img
        :src="album.cover"
        :alt="album.title"
        class="size-72 rounded-xl shadow-2xl object-cover mb-4"
      />
      <h1 class="text-xl font-bold tracking-tight">{{ album.title }}</h1>
      <p class="text-sm text-muted-foreground mt-0.5">
        {{ album.artist }} &middot; {{ album.year }}
      </p>
    </div>

    <!-- Action Bar -->
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-3">
        <Button variant="ghost" size="icon">
          <HeartIcon class="size-5!" />
        </Button>
        <Button variant="ghost" size="icon">
          <ShuffleIcon class="size-5!" />
        </Button>
      </div>

      <Button size="icon-lg" class="rounded-full bg-green-500 hover:bg-green-400 text-black">
        <PlayIcon class="size-5! ml-0.5" />
      </Button>
    </div>

    <div class="flex flex-col">
      <div
        v-for="track in tracks"
        :key="track.number"
        class="flex items-center gap-3 py-3"
      >
        <div class="flex flex-col min-w-0 flex-1">
          <span class="text-sm font-medium truncate">{{ track.title }}</span>
          <span class="text-xs text-muted-foreground truncate">{{ album.artist }}</span>
        </div>

        <Menu.Root>
          <Menu.Trigger as-child>
            <Button variant="ghost" size="icon-sm" :aria-label="`Options for ${track.title}`">
              <EllipsisIcon class="size-4!" />
            </Button>
          </Menu.Trigger>

          <Menu.Content>
            <Menu.Item value="queue">
              <PlusCircleIcon /> Add to queue
            </Menu.Item>
            <Menu.Item value="like">
              <HeartIcon /> Save to Liked Songs
            </Menu.Item>
            <Menu.Item value="artist">
              <UserIcon /> Go to artist
            </Menu.Item>
            <Menu.Item value="album">
              <DiscIcon /> Go to album
            </Menu.Item>

            <Menu.Root>
              <Menu.TriggerItem>
                <ListPlusIcon class="size-4" /> Add to playlist
              </Menu.TriggerItem>

              <Menu.Content>
                <Menu.Item v-for="playlist in playlists" :key="playlist.name" :value="playlist.name" @click="addToPlaylist(playlist.name)">
                  <ListMusicIcon /> {{ playlist.name }}
                </Menu.Item>
                <Menu.Separator />
                <Menu.Item value="new-playlist">
                  <PlusCircleIcon /> New playlist
                </Menu.Item>
              </Menu.Content>
            </Menu.Root>

            <Menu.Item value="radio">
              <RadioIcon /> Go to song radio
            </Menu.Item>
            <Menu.Item value="lyrics">
              <MicVocalIcon /> Show lyrics
            </Menu.Item>
            <Menu.Item value="share">
              <Share2Icon /> Share
            </Menu.Item>
            <Menu.Item value="hide">
              <BanIcon /> Hide song
            </Menu.Item>
          </Menu.Content>
        </Menu.Root>
      </div>
    </div>
  </div>
</template>
