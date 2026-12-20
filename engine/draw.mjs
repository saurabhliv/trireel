export const TAU = 2 * Math.PI;
export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a, b, p) => a + (b - a) * p;
export const smooth = p => clamp(p) ** 2 * (3 - 2 * clamp(p));
export const beat = (t, a, b) => smooth((t - a) / (b - a));
export const fract = v => v - Math.floor(v);

export function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
export function circle(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, Math.max(0, r), 0, TAU);
  c.fill();
}
export function ellipse(c, x, y, rx, ry, color) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU);
  c.fill();
}
export function path(c, points, {fill, stroke, width = 2, close = false} = {}) {
  c.beginPath();
  points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  if (close || fill) c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
}
export function rect(c, x, y, w, h, color, radius = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, Math.max(0, w), Math.max(0, h), radius);
  c.fill();
}
export function label(c, value, x, y, {size = 16, color = "#fff", weight = 700,
  align = "left", family = "system-ui"} = {}) {
  c.fillStyle = color;
  c.font = `${weight} ${size}px ${family}`;
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillText(value, x, y);
}
export function backdrop(c, {w, h}, top, bottom) {
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, top);
  sky.addColorStop(1, bottom);
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
}
export function grid(c, w, h, spacing, color) {
  c.beginPath();
  for (let x = w / 2 % spacing; x < w; x += spacing) { c.moveTo(x, 0); c.lineTo(x, h); }
  for (let y = h / 2 % spacing; y < h; y += spacing) { c.moveTo(0, y); c.lineTo(w, y); }
  c.strokeStyle = color;
  c.lineWidth = 1;
  c.stroke();
}
export const grain = (() => {
  const rng = random(108);
  return Array.from({length: 3700}, () => [rng(), rng(), rng()]);
})();
export function texture(c, {w, h}, color, strength = .24, step = 1) {
  c.fillStyle = color;
  for (let i = 0; i < grain.length; i += step) {
    const [x, y, a] = grain[i];
    c.globalAlpha = a * strength;
    c.fillRect(x * w, y * h, .7 + 1.7 * a, .7 + a);
  }
  c.globalAlpha = 1;
}
export function subject(c, frame, scale = 1) {
  c.translate(frame.w / 2, frame.h / 2);
  c.scale(scale, scale);
}

export function story(t) {
  const walk = beat(t, .45, 4.55);
  const plant = beat(t, 4.6, 5.65);
  const grow = beat(t, 5.7, 8.25);
  return {
    x: mix(-220, -42, walk) - 40 * beat(t, 6.05, 7.2),
    stride: Math.sin(t * 9) * Math.sin(Math.PI * walk),
    plant, grow,
    seed: t < 5.42,
    flourish: beat(t, 7.5, 9.2)
  };
}
