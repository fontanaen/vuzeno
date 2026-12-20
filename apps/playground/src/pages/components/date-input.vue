<script setup lang="ts">
import { CalendarDateTime, DateFormatter, type DateValue, getLocalTimeZone } from "@internationalized/date";
import { DateInput } from "@vuzeno/registry/ui/date-input";
import { Calendar } from "@vuzeno/ui/components/calendar";
import { Field, FieldGroup, FieldLabel } from "@vuzeno/ui/components/field";
import { computed, shallowRef } from "vue";

definePage({
  name: "components.date-input",
});

const timeFormatter = new DateFormatter("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h12",
});

const date = shallowRef<DateValue>(new CalendarDateTime(2026, 3, 16, 12, 30, 10));

const dateInputValue = computed<DateValue[]>({
  get: () => [date.value],
  set: ([value]) => {
    if (value) {
      date.value = value;
    }
  },
});

const formattedDate = computed(() => date.value.toDate(getLocalTimeZone()).toLocaleString());
</script>

<template>
  <FieldGroup class="grid grid-cols-2 gap-0">
    <Field>
      <FieldLabel>Date</FieldLabel>
      <div class="border border-input rounded-lg p-1 dark:bg-input/30 w-fit!">
        <Calendar v-model="date" class="w-fit" />
      </div>
    </Field>

    <DateInput.Root v-model="dateInputValue" granularity="second" :hour-cycle="12" :formatter="timeFormatter" invalid>
      <DateInput.Label>Time</DateInput.Label>
      <DateInput.Control>
        <DateInput.SegmentGroup v-slot="segment">
          <DateInput.Segment :segment="segment" />
        </DateInput.SegmentGroup>
      </DateInput.Control>
    </DateInput.Root>
  </FieldGroup>

  <p class="text-sm">
    {{ formattedDate }}
  </p>
</template>
