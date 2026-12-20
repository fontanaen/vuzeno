<script setup lang="ts">
import { CalendarDate } from "@internationalized/date";
import { CalendarIcon, DollarSignIcon, TagIcon, ToggleRightIcon, UserIcon } from "@lucide/vue";
import { Field, type Filter, Filters, type FiltersSize, type FiltersVariant, isFilterRangeValue, Operator } from "@vuzeno/registry/ui/filters";
import { Button } from "@vuzeno/ui/components/button";
import { ButtonGroup } from "@vuzeno/ui/components/button-group";
import { computed, h, type Ref, ref } from "vue";

definePage({
  name: "components.filters",
});

const variant = ref<FiltersVariant>("outline");
const size = ref<FiltersSize>("md");

const statusColors: Record<string, string> = {
  active: "bg-green-500",
  inactive: "bg-red-500",
  pending: "bg-yellow-500",
  cancelled: "bg-gray-500",
  completed: "bg-blue-500",
  refunded: "bg-purple-500",
  failed: "bg-pink-500",
};

const statusOptions = {
  searchable: true,
  items: [
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
    { label: "Pending", value: "pending" },
    { label: "Cancelled", value: "cancelled" },
    { label: "Completed", value: "completed" },
    { label: "Refunded", value: "refunded" },
    { label: "Failed", value: "failed" },
  ],
  renderOption: (option: { label: string; value: string }) => h("div", { class: "flex items-center gap-2" }, [h("span", { class: `size-2 rounded-full ${statusColors[option.value]}` }), h("span", option.label)]),
};

const fields = [
  Field.Group({
    label: "Base",
    fields: [
      Field.TextField({
        key: "status",
        label: "Status",
        icon: TagIcon,
        operators: [
          Operator.Eq({ label: "is", inputType: "select", options: statusOptions }),
          Operator.Neq({ label: "is not", inputType: "select", options: statusOptions }),
          Operator.In({ label: "include", options: statusOptions }),
        ],
      }),
      Field.TextField({
        key: "name",
        label: "Name",
        icon: UserIcon,
        operators: [Operator.Eq({ label: "is" }), Operator.Neq({ label: "is not" }), Operator.Null({ label: "is empty" }), Operator.NotNull({ label: "is not empty" }), Operator.Contain({ label: "contains" })],
      }),
    ],
  }),
  Field.Group({
    label: "Dates",
    fields: [
      Field.DateField({
        key: "created_at",
        label: "Created At",
        icon: CalendarIcon,
        min: new CalendarDate(2026, 1, 3),
        max: new CalendarDate(2026, 1, 10),
        operators: [Operator.Eq({ label: "is" }), Operator.Btw({ label: "between" })],
      }),
      Field.DateField({
        key: "updated_at",
        label: "Updated At",
        icon: CalendarIcon,
        operators: [
          Operator.Eq({
            label: "is",
            inputType: "select",
            options: {
              items: [
                { label: "Today", value: new CalendarDate(2026, 1, 3) },
                { label: "Yesterday", value: new CalendarDate(2026, 1, 2) },
              ],
            },
          }),
          Operator.Btw({ label: "between" }),
        ],
      }),
    ],
  }),
  Field.Group({
    label: "Numbers",
    fields: [
      Field.NumberField({
        key: "price",
        label: "Price",
        icon: DollarSignIcon,
        min: 0,
        max: 1000,
        step: 10,
        numberFormat: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
        operators: [Operator.Lt({ label: "less than", default: true, defaultValue: 500 }), Operator.Btw({ label: "between" })],
      }),
    ],
  }),
  Field.Group({
    label: "Booleans",
    fields: [
      Field.BooleanField({
        key: "is_active",
        label: "Is Active",
        icon: ToggleRightIcon,
        operators: [Operator.Eq({ label: "is", inputType: "switch" }), Operator.Neq({ label: "is not", inputType: "switch" })],
      }),
    ],
  }),
];

const filters: Ref<Filter[]> = ref([{ field: "price", operator: "btw", value: [100, 1000] }]);

const json = computed(() =>
  JSON.stringify(
    filters.value.map(({ field, operator, value }) => ({
      field,
      operator,
      value: isFilterRangeValue(value) ? { start: value.start.toString(), end: value.end.toString() } : value instanceof CalendarDate ? value.toString() : value,
    })),
    null,
    2,
  ),
);
</script>

<template>
  <div class="space-y-4">
    <h1 class="text-3xl font-bold">Filter</h1>

    <div class="space-y-4">
        <h2 class="text-xl font-bold">Example</h2>

        <div class="grid grid-cols-1 gap-4">
            <h3 class="text-lg font-bold">Basic Filter</h3>
        </div>

        <ButtonGroup>
            <Button size="sm" variant="outline" @click="variant = 'outline'">outline</Button>
            <Button size="sm" variant="outline" @click="variant = 'secondary'">secondary</Button>
        </ButtonGroup>

        <ButtonGroup>
            <Button size="sm" variant="outline" @click="size = 'sm'">sm</Button>
            <Button size="sm" variant="outline" @click="size = 'md'">md</Button>
            <Button size="sm" variant="outline" @click="size = 'lg'">lg</Button>
        </ButtonGroup>

        <Filters.Provider v-model:filters="filters" :variant="variant" :size="size" :fields="fields">
            <Filters.Menu>
                <Filters.MenuTrigger />
                <Filters.MenuContent />
            </Filters.Menu>

            <Filters.Group>
                <Filters.Item v-for="filter in filters" :key="`${filter.field}:${filter.operator}`" :filter="filter" />
            </Filters.Group>

            <Filters.Clear />
        </Filters.Provider>

        <div class="bg-muted p-4 rounded-md text-xs">
            <pre>{{ json }}</pre>
        </div>
    </div>
  </div>
</template>