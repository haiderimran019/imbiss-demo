import assert from "node:assert/strict";
import { test } from "node:test";
import { MENU } from "../data/menu.ts";
import { restoreLines } from "../lib/cart.ts";
import { searchMenu } from "../lib/search.ts";

const names = (query: string) => searchMenu(MENU, query).flatMap((c) => c.items.map((i) => i.name));

test("menu ids are unique and prices are positive whole numbers", () => {
  const items = MENU.flatMap((c) => c.items);
  const ids = [...items.map((i) => i.id), ...MENU.map((c) => c.id)];
  assert.equal(new Set(ids).size, ids.length);
  for (const o of items.flatMap((i) => i.options)) assert.ok(Number.isInteger(o.price) && o.price > 0);
});

test("search ignores accents, case, punctuation and word order", () => {
  assert.ok(names("jalapeno").includes("Jalapeño Sauce"));
  assert.deepEqual(names("WINGS korean"), ["Korean Wings"]);
  assert.deepEqual(names("mac n loaded"), ["Mac N' Loaded"]);
});

test("search shows everything for blank input and nothing for no match", () => {
  const all = MENU.flatMap((c) => c.items).length;
  assert.equal(names("   ").length, all);
  assert.equal(names("?!").length, all);
  assert.deepEqual(names("sushi"), []);
});

test("a saved cart takes names and prices from the menu", () => {
  const [line] = restoreLines([{ key: "classic-beef::Double", name: "Old name", unitPrice: 1, qty: 2 }], MENU);
  assert.deepEqual(line, {
    key: "classic-beef::Double",
    itemId: "classic-beef",
    name: "Classic Beef",
    option: "Double",
    unitPrice: 1130,
    qty: 2,
  });
});

test("a saved cart keeps its order and drops broken or removed lines", () => {
  const saved = [
    { key: "soft-drink::Regular", qty: 1 },
    null,
    5,
    { key: "gone::Regular", qty: 1 },
    { key: "bbq-wings::Regular", qty: -3 },
    { key: "curly-fries::Regular", qty: "2" },
    { key: "classic-beef::Single", qty: 1 },
  ];
  assert.deepEqual(restoreLines(saved, MENU).map((l) => l.itemId), ["soft-drink", "classic-beef"]);
  for (const bad of [null, undefined, {}, "x", 7]) assert.deepEqual(restoreLines(bad, MENU), []);
});
