import assert from "node:assert";
import {it} from "vitest";
import {interpolateBasis, interpolateNumber, interpolateRgb, quantize} from "d3-interpolate";

it("quantize(interpolate, n) returns n uniformly-spaced samples from the specified interpolator", () => {
  assert.deepStrictEqual(quantize(interpolateNumber(0, 1), 5), [
    0 / 4,
    1 / 4,
    2 / 4,
    3 / 4,
    4 / 4
  ]);
  assert.deepStrictEqual(quantize(interpolateRgb("steelblue", "brown"), 5), [
    "rgb(70, 130, 180)",
    "rgb(94, 108, 146)",
    "rgb(118, 86, 111)",
    "rgb(141, 64, 77)",
    "rgb(165, 42, 42)"
  ]);
});

it("quantize(interpolateBasis(values), n) ends with the last value", () => {
  assert.deepStrictEqual(quantize(interpolateBasis([18, 38, 10, 4, 50, 69, 70, 53, 31, 57]), 3), [18, 58.5625, 57]);
});

it("quantize(interpolate, 1) returns the sample at t = 0", () => {
  assert.deepStrictEqual(quantize(interpolateRgb("red", "blue"), 1), ["rgb(255, 0, 0)"]);
});
