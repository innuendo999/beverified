// Guilloche (security-print line pattern), decoration for the hero background. 18 lines on the right part.
export function guilloche() {
  const out = [];
  for (let k = 0; k < 18; k++) {
    const amp = 26 + k * 3, ph = k * 0.42, y0 = 120 + k * 22;
    let d = "";
    for (let x = 560; x <= 1440; x += 10) {
      const y = y0 + amp * Math.sin(x / 70 + ph) * Math.cos(x / 210 - ph * 0.6);
      d += `${x === 560 ? "M" : "L"}${x} ${y.toFixed(1)}`;
    }
    out.push({ d, strong: k % 3 === 0 });
  }
  return out;
}
