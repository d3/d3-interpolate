import value from "./value.js";

export default function(a, b) {
  var i = {},
      c = {},
      k;

  if (a === null || typeof a !== "object") a = {};
  if (b === null || typeof b !== "object") b = {};

  for (k in b) {
    if (k in a && (k !== "__proto__" || Object.prototype.hasOwnProperty.call(a, k))) {
      set(i, k, value(a[k], b[k]));
    } else {
      set(c, k, b[k]);
    }
  }

  return function(t) {
    for (k in i) set(c, k, i[k](t));
    return c;
  };
}

function set(object, key, value) {
  if (key === "__proto__") {
    Object.defineProperty(object, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    object[key] = value;
  }
}
