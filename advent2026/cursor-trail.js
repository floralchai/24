(() => {
  if (window.__sparkleEffect) return;
  window.__sparkleEffect = true;

  // With reduced motion on, sparkles fade in place instead of moving
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const symbols = ["✦", "♪", "✧", "♡"];
  const colors = ["#ff5b9a", "#77b5fe", "#ffd447", "#b784ff"];

  let lastSpawn = 0;

  function random(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  function createSparkle(x, y, dx, dy, size, duration,
                         symbol = random(symbols), color = random(colors)) {
    const sparkle = document.createElement("span");

    sparkle.textContent = symbol;

    Object.assign(sparkle.style, {
      position: "fixed",
      left: x + (calm ? dx : 0) + "px",
      top: y + (calm ? dy : 0) + "px",
      zIndex: "2147483647",
      pointerEvents: "none",
      userSelect: "none",
      fontFamily: "sans-serif",
      fontSize: size + "px",
      fontWeight: "bold",
      scale: "1",
      lineHeight: "1",
      color: color,
      textShadow: "0 0 8px currentColor",
      transform: "translate(-50%, -50%)",
      opacity: "1",
      transition: `transform ${Math.min(duration, 600)}ms ease-out, scale ${duration}ms linear, opacity ${duration}ms ease-in`
    });

    document.body.appendChild(sparkle);

    // Start animation
    sparkle.getBoundingClientRect();

    if (!calm) {
      sparkle.style.transform =
        `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(360deg)`;
    }

    sparkle.style.scale = "0.2";
    sparkle.style.opacity = "0";

    setTimeout(() => sparkle.remove(), duration + 50);
  }

  // Continuous sparkle trail
  function trail(x, y) {
    const now = performance.now();

    if (now - lastSpawn < 30) return;
    lastSpawn = now;

    createSparkle(
      x, y,
      (Math.random() - 0.5) * 30,
      (Math.random() - 0.5) * 30 - 10,
      17, 550
    );
  }

  // Point on a heart outline, i from 0 to total
  function heartPoint(i, total) {
    const a = (Math.PI * 2 * i) / total;

    return [
      16 * Math.sin(a) ** 3 * 4.5,
      -(13 * Math.cos(a) - 5 * Math.cos(2 * a) -
        2 * Math.cos(3 * a) - Math.cos(4 * a)) * 4.5
    ];
  }

  // Point on a five-point star outline, i from 0 to total
  function starPoint(i, total) {
    const position = (i / total) * 10;
    const corner = Math.floor(position);
    const step = position - corner;

    function tip(n) {
      const radius = n % 2 === 0 ? 85 : 38;
      const angle = (Math.PI * n) / 5 - Math.PI / 2;
      return [Math.cos(angle) * radius, Math.sin(angle) * radius];
    }

    const [x1, y1] = tip(corner);
    const [x2, y2] = tip(corner + 1);

    return [x1 + (x2 - x1) * step, y1 + (y2 - y1) * step];
  }

  // Explosion effect: each click draws a heart or a star
  function explode(x, y) {
    const heart = Math.random() < 0.5;
    const point = heart ? heartPoint : starPoint;
    const symbol = heart ? "♥" : "★";
    const color = random(colors);
    const total = 30;

    for (let i = 0; i < total; i++) {
      const [dx, dy] = point(i, total);
      createSparkle(x, y, dx, dy, 18, 1800, symbol, color);
    }
  }

  // Mouse and pen movement
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch") trail(e.clientX, e.clientY);
  }, { passive: true });

  // Finger movement (keeps going while the page scrolls)
  document.addEventListener("touchmove", (e) => {
    const touch = e.touches[0];
    trail(touch.clientX, touch.clientY);
  }, { passive: true });

  // Burst on a real click or tap, not on a scroll swipe or right click
  let press = null;

  document.addEventListener("pointerdown", (e) => {
    press = e.isPrimary && e.button === 0
      ? { id: e.pointerId, x: e.clientX, y: e.clientY }
      : null;
  }, { passive: true });

  document.addEventListener("pointerup", (e) => {
    if (press && press.id === e.pointerId &&
        Math.hypot(e.clientX - press.x, e.clientY - press.y) < 10) {
      explode(e.clientX, e.clientY);
    }
    press = null;
  }, { passive: true });

  document.addEventListener("pointercancel", () => {
    press = null;
  }, { passive: true });

})();
