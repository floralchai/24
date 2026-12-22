// sparkle cursor trail, with a burst on click or tap
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const glyphs = ["✦", "♪", "✧", "♡"];
  const palette = ["#ff5b9a", "#77b5fe", "#ffd447", "#b784ff"];
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  let lastSpawn = 0;

  function spark(x, y, dx, dy, size, life) {
    const el = document.createElement("span");
    el.textContent = pick(glyphs);
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:9999;pointer-events:none;` +
      `font-size:${size}px;color:${pick(palette)};text-shadow:0 0 8px currentColor;` +
      `transform:translate(-50%,-50%);transition:transform ${life}ms ease-out,opacity ${life}ms ease-out`;
    document.body.appendChild(el);
    el.getBoundingClientRect(); // lets the transition start
    el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2)`;
    el.style.opacity = "0";
    setTimeout(() => el.remove(), life);
  }

  addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - lastSpawn < 28) return;
    lastSpawn = now;
    spark(e.clientX, e.clientY, (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 24 - 10, 16, 460);
  }, { passive: true });

  addEventListener("pointerdown", (e) => {
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      spark(e.clientX, e.clientY, Math.cos(angle) * 48, Math.sin(angle) * 48, 20, 600);
    }
  }, { passive: true });
})();
