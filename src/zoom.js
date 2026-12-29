var epsilon2 = 1e-12;

// exp(asinh(x)), without cancellation for negative x.
function expasinh(x) {
  var y = Math.sqrt(x * x + 1) + Math.abs(x);
  return x < 0 ? 1 / y : y;
}

export default (function zoomRho(rho, rho2, rho4) {

  // p0 = [ux0, uy0, w0]
  // p1 = [ux1, uy1, w1]
  function zoom(p0, p1) {
    var ux0 = p0[0], uy0 = p0[1], w0 = p0[2],
        ux1 = p1[0], uy1 = p1[1], w1 = p1[2],
        dx = ux1 - ux0,
        dy = uy1 - uy0,
        d2 = dx * dx + dy * dy,
        i,
        S;

    // Special case for u0 ≅ u1.
    if (d2 < epsilon2) {
      S = Math.log(w1 / w0) / rho;
      i = function(t) {
        return [
          ux0 + t * dx,
          uy0 + t * dy,
          w0 * Math.exp(rho * t * S)
        ];
      }
    }

    // General case.
    else {
      var d1 = Math.sqrt(d2),
          b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1),
          b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1),
          e0 = expasinh(-b0), // exp(r0)
          f0 = 1 / e0,
          g0 = e0 + f0,
          k = w0 / (rho2 * d1);
      S = Math.log(expasinh(-b1) * f0) / rho; // (r1 - r0) / rho
      i = function(t) {
        var e = Math.exp(t * S * rho),
            c = e * e * e0 + f0, // 2 e cosh(rho s + r0)
            u = k * (e * e - 1) / c;
        return [
          ux0 + u * dx,
          uy0 + u * dy,
          w0 * (g0 * e / c)
        ];
      }
    }

    i.duration = Math.abs(S) * 1000 * rho / Math.SQRT2;

    return i;
  }

  zoom.rho = function(_) {
    var _1 = Math.max(1e-3, +_), _2 = _1 * _1, _4 = _2 * _2;
    return zoomRho(_1, _2, _4);
  };

  return zoom;
})(Math.SQRT2, 2, 4);
