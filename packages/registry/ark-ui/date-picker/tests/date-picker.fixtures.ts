import { parseDate } from "@internationalized/date";
import { h } from "vue";
import { DatePicker } from "../index";

export const march2026 = () =>
  h(DatePicker.Root, { defaultFocusedValue: parseDate("2026-03-01") }, () => [
    h(DatePicker.Control, () => [h(DatePicker.Input), h(DatePicker.Trigger, () => "Open")]),
    h(DatePicker.Content, () => h(DatePicker.Calendar)),
  ]);
