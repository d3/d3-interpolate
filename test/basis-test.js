import assert from "node:assert";
import {it} from "vitest";
import {interpolateBasis, interpolateRgbBasis} from "d3-interpolate";

it("interpolateBasis returns the sole control value throughout the interval", () => {
  const interpolate = interpolateBasis([7]);
  for (const t of [0, 0.5, 1]) assert.strictEqual(interpolate(t), 7);
});

it("interpolateRgbBasis preserves a single color", () => {
  const interpolate = interpolateRgbBasis(["red"]);
  for (const t of [0, 0.5, 1]) assert.strictEqual(interpolate(t), "rgb(255, 0, 0)");
});
