// The hanging letter is a damped pendulum: it settles on load and swings when pushed.
const load = document.querySelector(".load");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const STIFFNESS = 9;
const DAMPING = 0.75;
const MAX_SPEED = 45;
// Neighbours the letter bumps into: the "l" on its left and the mast on its right.
const MAX_ANGLE = 2.6;
const MIN_ANGLE = -7;
const BOUNCE = -0.4;

let angle = 0;
let speed = 0;
let last = 0;
let frame = 0;

function step(now) {
  const dt = Math.min((now - last) / 1000, 0.032);
  last = now;
  speed += (-STIFFNESS * angle - DAMPING * speed) * dt;
  angle += speed * dt;
  if (angle > MAX_ANGLE || angle < MIN_ANGLE) {
    angle = Math.max(MIN_ANGLE, Math.min(MAX_ANGLE, angle));
    speed *= BOUNCE;
  }
  const settled = Math.abs(angle) < 0.03 && Math.abs(speed) < 0.1;
  if (settled) angle = speed = 0;
  load.setAttribute("transform", `rotate(${angle.toFixed(3)} 669 90)`);
  frame = settled ? 0 : requestAnimationFrame(step);
}

function push(amount) {
  if (still.matches) return;
  speed = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, speed + amount));
  if (frame) return;
  last = performance.now();
  frame = requestAnimationFrame(step);
}

// Dragging right moves the letter right, which is a negative rotation around the trolley.
load.addEventListener("pointermove", (event) => push(-event.movementX * 0.9));
load.addEventListener("click", (event) => {
  const box = load.getBoundingClientRect();
  push(event.clientX < box.left + box.width / 2 ? -20 : 20);
});

still.addEventListener("change", () => {
  if (!still.matches) return;
  cancelAnimationFrame(frame);
  frame = angle = speed = 0;
  load.removeAttribute("transform");
});

push(-19);
