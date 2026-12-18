import { it, expect } from "vitest";
import { matches, initial, tpl, compat } from "./model";
const t = initial.find((r) => r.module === tpl)!;
it("validates catalog seeds", () =>
  initial
    .filter((r) => r.module === tpl)
    .forEach((r) => expect(matches(initial, r, {})).toBe(true)));
it("rejects mismatched plans and builders", () => {
  expect(matches(initial, t, { Plan: "other" })).toBe(false);
  expect(matches(initial, { ...t, Dependencies: "Elementor" }, {})).toBe(false);
});
it("enforces blocked combinations", () =>
  expect(
    matches(
      [
        ...initial,
        { module: compat, Category: t.Category, Technology: t.Technology },
      ],
      t,
      {},
    ),
  ).toBe(false));
