export default function(a, b) {
  return a = +a, b = +b, function(t) {
    if (t === Infinity) return b > a ? Infinity : b < a ? -Infinity : a === b ? a : NaN;
    if (t === -Infinity) return b > a ? -Infinity : b < a ? Infinity : a === b ? a : NaN;
    return a * (1 - t) + b * t;
  };
}
