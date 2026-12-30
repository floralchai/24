  (() => {
    const glyphs = ["✦", "♪", "✧", "♡"];
    const palette = ["#ff5b9a", "#77b5fe", "#ffd447", "#b784ff"]; // swap for your unit
    let lastSpawn = 0;

    window.addEventListener("mousemove", (e) => {
      const now = performance.now();
      if (now - lastSpawn < 28) return;
      lastSpawn = now;

      const el = document.createElement("span");
      el.className = "bandori-trail";
      el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.style.color = palette[Math.floor(Math.random() * palette.length)];

      document.body.appendChild(el);

      requestAnimationFrame(() => {
        const driftX = (Math.random() - 0.5) * 24;
        const driftY = (Math.random() - 0.5) * 24 - 10;
        el.style.transform = `translate(calc(-50% + ${driftX}px), calc(-50% + ${driftY}px)) scale(0.2)`;
        el.style.opacity = "0";
      });

      setTimeout(() => el.remove(), 460);
    }, { passive: true });
  })();
