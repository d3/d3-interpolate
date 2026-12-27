export default function(a, b) {
  a = +a, b = +b;
  if (Object.is(a, b) && isFinite(a)) {
    const value = Math.round(a);
    return t => isFinite(t) ? value : NaN;
  }
  return function(t) {
    return Math.round(a * (1 - t) + b * t);
  };
}
