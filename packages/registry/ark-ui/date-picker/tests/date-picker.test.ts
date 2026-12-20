import { parseDate } from "@internationalized/date";
import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { DatePicker } from "../index";

await describeExamples("date-picker");

describe("DatePicker", () => {
  it("selects a day and closes", async () => {
    await render(() =>
      h(DatePicker.Root, { defaultFocusedValue: parseDate("2026-03-01") }, () => [
        h(DatePicker.Control, () => [h(DatePicker.Input), h(DatePicker.Trigger, () => "Open")]),
        h(DatePicker.Content, () => h(DatePicker.Calendar)),
      ]),
    );
    await page.getByRole("button", { name: /calendar/i }).click();
    await page.getByRole("button", { name: /March 17, 2026/ }).click();
    await expect.element(page.getByRole("textbox")).toHaveValue("03/17/2026");
    await expect.element(page.getByRole("grid")).not.toBeInTheDocument();
  });
});
