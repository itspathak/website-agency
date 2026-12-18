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
import { plans, validCount, countPages, forDisplay } from "./model";
it("offers each compatible design across the three standard plans", () => {
  for (const template of initial.filter((r) => r.module === tpl)) {
    for (const Plan of plans) {
      expect(matches(initial, template, { Plan })).toBe(true);
      expect(forDisplay(initial, template, Plan).Plan).toBe(Plan);
    }
    expect(matches(initial, template, { Technology: "unrelated" })).toBe(false);
  }
});
it("honours plan blocks without hiding other plans", () => {
  const rows = [
    ...initial,
    { module: compat, Technology: t.Technology, Plan: plans[0] },
  ];
  expect(matches(rows, t, { Plan: plans[0] })).toBe(false);
  expect(matches(rows, t, { Plan: plans[1] })).toBe(true);
});
it("checks 4, 9 and uncapped page counts", () => {
  expect(countPages("Home, , About; Blog,Contact")).toBe(4);
  for (const [i, limit] of [4, 9].entries()) {
    expect(validCount(plans[i], limit)).toBe(true);
    expect(validCount(plans[i], limit + 1)).toBe(false);
  }
  expect(validCount(plans[2], 1000)).toBe(true);
  expect(validCount(plans[2], 0)).toBe(false);
});
