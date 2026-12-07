// Header plot: a slope field for y' = sin t - y/2, with Euler's method drawn on top.
// Clicking the plot starts a new path from that point; the radio buttons change h.
const canvas = document.getElementById("field");
const ctx = canvas.getContext("2d");
const readout = document.getElementById("error-readout");
const restartButton = document.getElementById("restart");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The differential equation, and its exact solution so we can measure Euler's error.
// y' = sin t - y/2 is linear, so y = (y0 - p(t0)) e^(-(t - t0)/2) + p(t),
// where p(t) = 0.4 sin t - 0.8 cos t is a particular solution.
const f = (t, y) => Math.sin(t) - y / 2;
const particular = (t) => 0.4 * Math.sin(t) - 0.8 * Math.cos(t);
const exact = (t, t0, y0) => (y0 - particular(t0)) * Math.exp(-(t - t0) / 2) + particular(t);

// Colors come from the CSS variables in style.css, so the theme lives in one place
const styles = getComputedStyle(document.documentElement);
const color = (name) => styles.getPropertyValue(name).trim();
const COLORS = {
  field: color("--field"),
  exact: color("--muted"),
  path: color("--amber"),
};

let width = 0;
let height = 0;
let unit = 50; // pixels per 1 unit of t or y
let h = 0.5;
let start = null; // where the current path begins, as {t, y}
let points = [];
let frame = null;

// Convert between math coordinates (t, y) and canvas pixels (x, py).
// y = 0 sits a little below the middle so the hero text has room underneath.
const toX = (t) => t * unit;
const toPy = (y) => height * 0.5 - y * unit;
const toT = (x) => x / unit;
const toY = (py) => (height * 0.5 - py) / unit;

// Match the canvas's pixel count to the screen so lines stay sharp
function resize() {
  const ratio = window.devicePixelRatio || 1;
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  unit = Math.max(40, Math.min(72, width / 14));
}

// A short line at each grid point, tilted to the slope f(t, y) there
function drawField() {
  const spacing = 30;
  const half = 7;
  ctx.strokeStyle = COLORS.field;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  for (let x = spacing / 2; x < width; x += spacing) {
    for (let py = spacing / 2; py < height; py += spacing) {
      const m = f(toT(x), toY(py));
      // Direction (1, m) in math space; canvas y points down, so flip its sign
      const len = half / Math.hypot(1, m);
      ctx.moveTo(x - len, py + m * len);
      ctx.lineTo(x + len, py - m * len);
    }
  }
  ctx.stroke();

  // The t-axis
  ctx.setLineDash([3, 7]);
  ctx.beginPath();
  ctx.moveTo(0, toPy(0));
  ctx.lineTo(width, toPy(0));
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawExact() {
  ctx.strokeStyle = COLORS.exact;
  ctx.globalAlpha = 0.6;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let x = toX(start.t); x <= width + 2; x += 2) {
    const py = toPy(exact(toT(x), start.t, start.y));
    if (x === toX(start.t)) ctx.moveTo(x, py);
    else ctx.lineTo(x, py);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
}

// Draw the first `count` Euler points and the straight steps between them
function drawPath(count) {
  ctx.strokeStyle = COLORS.path;
  ctx.fillStyle = COLORS.path;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < count; i++) {
    const x = toX(points[i].t);
    const py = toPy(points[i].y);
    if (i === 0) ctx.moveTo(x, py);
    else ctx.lineTo(x, py);
  }
  ctx.stroke();

  const radius = h >= 0.25 ? 3.5 : 2;
  for (let i = 0; i < count; i++) {
    ctx.beginPath();
    ctx.arc(toX(points[i].t), toPy(points[i].y), radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function render(count) {
  ctx.clearRect(0, 0, width, height);
  drawField();
  if (!start) return;
  drawExact();
  drawPath(count);
}

// Euler's method: from (t, y), step along the slope for a distance h, repeat
function eulerPoints(t0, y0) {
  const result = [{ t: t0, y: y0 }];
  let t = t0;
  let y = y0;
  const end = toT(width);
  while (t < end) {
    y = y + h * f(t, y);
    t = t + h;
    result.push({ t, y });
  }
  return result;
}

function updateReadout() {
  const last = points[points.length - 1];
  const error = Math.abs(last.y - exact(last.t, start.t, start.y));
  const steps = points.length - 1;
  readout.textContent = `Error after ${steps} steps: ${error.toFixed(3)}`;
}

// Start a path at (t0, y0) and draw it one step at a time
function run(t0, y0) {
  start = { t: t0, y: y0 };
  points = eulerPoints(t0, y0);
  updateReadout();
  cancelAnimationFrame(frame);

  if (reduceMotion) {
    render(points.length);
    return;
  }

  // The whole path takes at most ~1.6 seconds, however many steps it has
  const duration = Math.min(1600, points.length * 110);
  const began = performance.now();
  function step(now) {
    const progress = Math.min(1, (now - began) / duration);
    render(Math.max(1, Math.ceil(progress * points.length)));
    if (progress < 1) frame = requestAnimationFrame(step);
  }
  frame = requestAnimationFrame(step);
}

function randomStart() {
  const yLimit = (height * 0.5) / unit;
  const t0 = Math.random() * 2;
  const y0 = (Math.random() * 2 - 1) * yLimit * 0.8;
  run(t0, y0);
}

canvas.addEventListener("click", (event) => {
  const box = canvas.getBoundingClientRect();
  run(toT(event.clientX - box.left), toY(event.clientY - box.top));
});

restartButton.addEventListener("click", randomStart);

document.querySelectorAll('input[name="h"]').forEach((input) => {
  input.addEventListener("change", () => {
    h = Number(input.value);
    if (start) run(start.t, start.y);
  });
});

window.addEventListener("resize", () => {
  resize();
  if (start) {
    points = eulerPoints(start.t, start.y);
    updateReadout();
  }
  render(points.length);
});

// One path draws itself when the page loads, starting high on the left
resize();
run(0.2, Math.min(2.6, (height * 0.5) / unit - 0.4));
