
(() => {
  if (window.__sparkleEffect) return;
  window.__sparkleEffect = true;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
      left: x + "px",
      top: y + "px",
      zIndex: "2147483647",
      pointerEvents: "none",
      userSelect: "none",
      fontFamily: "sans-serif",
      fontSize: size + "px",
      fontWeight: "bold",
      lineHeight: "1",
      color: random(colors),
      textShadow: "0 0 8px currentColor",
      transform: "translate(-50%, -50%)",
      opacity: "1",
      transition: `transform ${duration}ms ease-out, opacity ${duration}ms ease-out`
    });

    document.body.appendChild(sparkle);

    // Start animation
    sparkle.getBoundingClientRect();

    sparkle.style.transform =
      `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2) rotate(180deg)`;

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

  // Explosion effect
  function explode(x, y) {
    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 * i) / 16;
      const distance = 45 + Math.random() * 20;

      createSparkle(
        x, y,
        Math.cos(angle) * distance,
        Math.sin(angle) * distance,
        20, 650
      );
    }
  }

  // Mouse movement
  document.addEventListener("mousemove", (e) => {
    trail(e.clientX, e.clientY);
  }, { passive: true });

  // Touch movement
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") {
      trail(e.clientX, e.clientY);
    }
  }, { passive: true });

  // Click and tap
  document.addEventListener("pointerdown", (e) => {
    explode(e.clientX, e.clientY);
  }, { passive: true });

})();
