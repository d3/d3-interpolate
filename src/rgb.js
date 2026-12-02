import {rgb as colorRgb} from "d3-color";
import basis from "./basis.js";
import basisClosed from "./basisClosed.js";
import nogamma, {gamma} from "./color.js";

function rgbChannels(color) {
  return function(start, end) {
    var r = color((start = colorRgb(start)).r, (end = colorRgb(end)).r),
        g = color(start.g, end.g),
        b = color(start.b, end.b),
        opacity = nogamma(start.opacity, end.opacity);
    return function(t) {
      start.r = r(t);
      start.g = g(t);
      start.b = b(t);
      start.opacity = opacity(t);
      return start + "";
    };
  };
}

function rgbGamma(y) {
  var rgb = rgbChannels(gamma(y));
  rgb.gamma = rgbGamma;
  return rgb;
}

export default rgbGamma(1);

function toLinear(channel) {
  var magnitude = Math.abs(channel) / 255;
  return Math.sign(channel) * (magnitude <= 0.04045
      ? magnitude / 12.92
      : Math.pow((magnitude + 0.055) / 1.055, 2.4));
}

function fromLinear(channel) {
  var magnitude = Math.abs(channel);
  return 255 * Math.sign(channel) * (magnitude <= 0.0031308
      ? 12.92 * magnitude
      : 1.055 * Math.pow(magnitude, 1 / 2.4) - 0.055);
}

export var rgbLinear = rgbChannels(function(a, b) {
  var channel = nogamma(toLinear(a), toLinear(b));
  return function(t) { return fromLinear(channel(t)); };
});

function rgbSpline(spline) {
  return function(colors) {
    var n = colors.length,
        r = new Array(n),
        g = new Array(n),
        b = new Array(n),
        i, color;
    for (i = 0; i < n; ++i) {
      color = colorRgb(colors[i]);
      r[i] = color.r || 0;
      g[i] = color.g || 0;
      b[i] = color.b || 0;
    }
    r = spline(r);
    g = spline(g);
    b = spline(b);
    color.opacity = 1;
    return function(t) {
      color.r = r(t);
      color.g = g(t);
      color.b = b(t);
      return color + "";
    };
  };
}

export var rgbBasis = rgbSpline(basis);
export var rgbBasisClosed = rgbSpline(basisClosed);
