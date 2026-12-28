export default function(interpolator, n) {
  var samples = new Array(n);
  for (var i = 0; i < n; ++i) samples[i] = interpolator(n === 1 ? 0 : i / (n - 1));
  return samples;
}
