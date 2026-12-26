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

  function createSparkle(x, y, dx, dy, size, duration) {
    const sparkle = document.createElement("span");

    sparkle.textContent = random(symbols);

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
      color: random(colors),
      textShadow: "0 0 8px currentColor",
      transform: "translate(-50%, -50%)",
      opacity: "1",
      transition: `transform ${duration}ms cubic-bezier(0.1, 0.8, 0.3, 1), scale ${duration}ms linear, opacity ${duration}ms ease-in`
    });

    document.body.appendChild(sparkle);

    // Start animation
    sparkle.getBoundingClientRect();

    if (!calm) {
      sparkle.style.transform =
        `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(180deg)`;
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

  // Explosion effect: symbols burst out in all directions
  function explode(x, y) {
    const total = 18;

    for (let i = 0; i < total; i++) {
      // spread around the circle, with some randomness
      const angle = (Math.PI * 2 * (i + Math.random() - 0.5)) / total;
      const distance = 25 + Math.random() * 55;
      const size = 12 + Math.random() * 12;
      const duration = 700 + Math.random() * 500;

      createSparkle(
        x, y,
        Math.cos(angle) * distance,
        Math.sin(angle) * distance + 10, // slight fall
        size, duration
      );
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
