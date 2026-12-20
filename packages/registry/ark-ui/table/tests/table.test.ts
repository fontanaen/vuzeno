import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { type Component, h } from "vue";
import { describeExamples } from "../../../tests/examples";
import { render } from "../../../tests/render";
import { Table } from "../index";

await describeExamples("table");

describe("Table", () => {
  it("renders a semantic table and merges the class", async () => {
    const row = (part: Component, cells: string[]) => h(Table.Row, () => cells.map((cell) => h(part, { key: cell, class: "font-bold" }, () => cell)));
    await render(() => h(Table.Root, () => [h(Table.Header, () => row(Table.Head, ["Invoice", "Amount"])), h(Table.Body, () => row(Table.Cell, ["INV001", "$250"]))]));
    expect(page.getByText("Invoice").element().closest("thead th")).not.toBeNull();
    await expect.element(page.getByRole("cell", { name: "INV001" })).toHaveClass("font-bold");
  });
});
