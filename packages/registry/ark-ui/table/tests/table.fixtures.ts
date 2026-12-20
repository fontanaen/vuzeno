import { type Component, h } from "vue";
import { Table } from "../index";

const row = (part: Component, cells: string[]) => h(Table.Row, () => cells.map((cell) => h(part, { key: cell, class: "font-bold" }, () => cell)));

export const invoices = () => h(Table.Root, () => [h(Table.Header, () => row(Table.Head, ["Invoice", "Amount"])), h(Table.Body, () => row(Table.Cell, ["INV001", "$250"]))]);
