<script setup lang="ts">
import { useAsyncList } from "@ark-ui/vue";
import { CheckIcon, LoaderIcon, SearchIcon } from "@lucide/vue";
import { Autocomplete, type AutocompleteInputValueChangeDetails, createListCollection, useListCollection } from "@vuzeno/registry/ui/autocomplete";
import { computed, ref } from "vue";

definePage({
  name: "components.autocomplete",
});

type Item = { value: string; label: string };

const items: Item[] = [
  { value: "item-1", label: "Item 1" },
  { value: "item-2", label: "Item 2" },
  { value: "item-3", label: "Item 3" },
];

function containsFilter(itemString: string, filterText: string) {
  return itemString.toLowerCase().includes(filterText.toLowerCase());
}

const value = ref<string[]>([]);
const { collection, filter } = useListCollection<Item>({ initialItems: items, filter: containsFilter });

const asyncValue = ref<string[]>([]);
const list = useAsyncList<Item>({
  async load({ filterText, signal }) {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (signal?.aborted) {
      return { items: [] };
    }

    return { items: items.filter((item) => containsFilter(item.label, filterText ?? "")) };
  },
});
const asyncCollection = computed(() => createListCollection<Item>({ items: list.value.items }));

function handleAsyncInputChange(details: AutocompleteInputValueChangeDetails) {
  if (details.reason === "input-change") {
    list.value.setFilterText(details.inputValue);
  }
}
</script>

<template>
  <div class="flex flex-col gap-4 w-96">
    <Autocomplete.Root v-model="value" :collection="collection" @input-value-change="filter($event.inputValue)">
      <Autocomplete.Label>Search</Autocomplete.Label>
      <Autocomplete.Control>
        <Autocomplete.Indicators>
          <Autocomplete.Trigger as-child>
            <SearchIcon class="size-4" />
          </Autocomplete.Trigger>
        </Autocomplete.Indicators>
        <Autocomplete.Input placeholder="Search" />
      </Autocomplete.Control>

      <Autocomplete.Content>
        <Autocomplete.Empty>No results found</Autocomplete.Empty>
        <Autocomplete.ItemGroup v-if="collection.items.length > 0">
          <Autocomplete.ItemGroupLabel>Items</Autocomplete.ItemGroupLabel>
          <Autocomplete.Item v-for="item in collection.items" :key="item.value" :item="item">
            <Autocomplete.ItemText>{{ item.label }}</Autocomplete.ItemText>
            <Autocomplete.ItemIndicator>
              <CheckIcon />
            </Autocomplete.ItemIndicator>
          </Autocomplete.Item>
        </Autocomplete.ItemGroup>
      </Autocomplete.Content>
    </Autocomplete.Root>

    <Autocomplete.Root :collection="collection" disabled>
      <Autocomplete.Label>Disabled</Autocomplete.Label>
      <Autocomplete.Control>
        <Autocomplete.Indicators>
          <SearchIcon class="size-4" />
        </Autocomplete.Indicators>
        <Autocomplete.Input placeholder="Disabled" />
      </Autocomplete.Control>
    </Autocomplete.Root>

    <Autocomplete.Root v-model="asyncValue" :collection="asyncCollection" @input-value-change="handleAsyncInputChange">
      <Autocomplete.Label>Async search</Autocomplete.Label>
      <Autocomplete.Control>
        <Autocomplete.Indicators>
          <SearchIcon class="size-4" />
        </Autocomplete.Indicators>
        <Autocomplete.Input placeholder="Async Search" />
      </Autocomplete.Control>

      <Autocomplete.Content>
        <Autocomplete.Status v-if="list.loading">
          <LoaderIcon class="size-4 animate-spin" />
          <span>Loading...</span>
        </Autocomplete.Status>
        <Autocomplete.Status v-else-if="list.items.length === 0">
          {{ list.filterText ? "No results found" : "Start typing to search" }}
        </Autocomplete.Status>
        <template v-else>
          <Autocomplete.Status>{{ list.items.length }} results</Autocomplete.Status>
          <Autocomplete.Item v-for="item in list.items" :key="item.value" :item="item">
            <Autocomplete.ItemText>{{ item.label }}</Autocomplete.ItemText>
            <Autocomplete.ItemIndicator>
              <CheckIcon />
            </Autocomplete.ItemIndicator>
          </Autocomplete.Item>
        </template>
      </Autocomplete.Content>
    </Autocomplete.Root>
  </div>
</template>
