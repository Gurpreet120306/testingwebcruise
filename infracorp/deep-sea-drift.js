(() => {
  const canvas = document.querySelector(".deep-sea-drift");
  const context = canvas?.getContext("2d");
  if (!context) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cursor = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const particles = [];
  const visibleGlass = new Set();
  const glassCardSelector = [
    "#from-visions-to-lasting-value .ic-card-content",
    "#people .ic-team-placeholder",
    "#contacts .ic-card-content",
    ".ic-manthica .ic-m-card",
    ".project-deck__face"
  ].join(", ");
  let width = 0;
  let height = 0;
  let frame = 0;
  let lastTime;
  let elapsed = 0;

  function glowSprite(stops) {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const painter = sprite.getContext("2d");
    const gradient = painter.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (const [offset, color] of stops) gradient.addColorStop(offset, color);
    painter.fillStyle = gradient;
    painter.fillRect(0, 0, 64, 64);
    return sprite;
  }

  const light = glowSprite([
    [0, "#d3f9ff"], [.2, "#8ee3e5de"], [.52, "#57cedd4a"], [1, "#57cedd00"]
  ]);
  const haze = glowSprite([
    [0, "#1ca7ad44"], [.42, "#16889922"], [1, "#12698e00"]
  ]);

  function wrap(position, span) {
    const padding = 28;
    const cycle = span + padding * 2;
    return ((position + padding) % cycle + cycle) % cycle - padding;
  }

  function collectGlow(glass, x, y, depth, shimmer) {
    const radius = 6 + depth * 11;
    const { bounds, glows } = glass;
    if (x < bounds.left - radius || x > bounds.right + radius
      || y < bounds.top - radius || y > bounds.bottom + radius) return;

    const left = (x - bounds.left) / bounds.width * 100;
    const top = (y - bounds.top) / bounds.height * 100;
    const opacity = (.13 + depth * .20) * shimmer;
    glows.push(`radial-gradient(circle ${radius.toFixed(1)}px at ${left.toFixed(2)}% ${top.toFixed(2)}%, rgb(198 244 255 / ${opacity.toFixed(3)}), rgb(113 217 240 / ${(opacity * .34).toFixed(3)}) 38%, transparent)`);
  }

  function paint() {
    const glass = Array.from(visibleGlass, (card) => ({
      card, bounds: card.getBoundingClientRect(), glows: []
    })).filter(({ bounds }) => bounds.width && bounds.height);
    context.clearRect(0, 0, width, height);
    const sweep = elapsed * .085;
    const hazeSize = Math.max(width, height) * .82;
    context.globalAlpha = .46;
    context.drawImage(haze,
      width * .07 + Math.sin(sweep) * width * .12 + cursor.x * 26,
      -hazeSize * .30 + Math.cos(sweep) * 24 + cursor.y * 18,
      hazeSize, hazeSize * .72
    );
    context.globalAlpha = .32;
    context.drawImage(haze,
      width * .38 + Math.cos(sweep * .73) * width * .14 - cursor.x * 19,
      height * .44 + Math.sin(sweep) * 21 - cursor.y * 14,
      hazeSize * .83, hazeSize * .60
    );

    for (const particle of particles) {
      const phase = elapsed * particle.sway + particle.phase;
      const depth = particle.depth;
      const x = wrap(particle.x * width + Math.sin(phase) * (8 + depth * 21)
        + elapsed * particle.current + cursor.x * (8 + depth * 27), width);
      const y = wrap(particle.y * height + elapsed * particle.sink
        + Math.cos(phase * .84) * 12 + cursor.y * (5 + depth * 20), height);
      const size = 2.8 + depth * 7;
      const shimmer = .82 + Math.sin(phase * 1.3) * .18;
      context.globalAlpha = (.21 + depth * .29) * shimmer;
      context.drawImage(light, x - size / 2, y - size / 2, size, size);
      for (const panel of glass) collectGlow(panel, x, y, depth, shimmer);
    }
    context.globalAlpha = 1;

    for (const { card, glows } of glass) {
      if (glows.length) {
        card.style.setProperty("--particle-glows", glows.join(", "));
      } else if (card.style.getPropertyValue("--particle-glows")) {
        card.style.removeProperty("--particle-glows");
      }
    }
  }

  function tick(now) {
    const delta = lastTime === undefined ? 0 : Math.min(.05, (now - lastTime) / 1000);
    lastTime = now;
    elapsed += delta;
    const follow = 1 - Math.exp(-3.2 * delta);
    cursor.x += (cursor.targetX - cursor.x) * follow;
    cursor.y += (cursor.targetY - cursor.y) * follow;
    paint();
    frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    lastTime = undefined;
    if (document.hidden) return;
    if (reducedMotion.matches) {
      cursor.x = cursor.y = 0;
      paint();
    } else {
      frame = requestAnimationFrame(tick);
    }
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const density = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);

    const count = Math.max(27, Math.min(80, Math.round(width * height / 11800)));
    while (particles.length < count) {
      const depth = Math.random() ** 1.5;
      particles.push({
        x: Math.random(), y: Math.random(), depth,
        phase: Math.random() * Math.PI * 2,
        sway: .13 + depth * .19,
        sink: 3 + depth * 14,
        current: (Math.random() - .35) * (4 + depth * 6)
      });
    }
    particles.length = count;
    if (!document.hidden) paint();
  }

  function resetCursor() {
    cursor.targetX = cursor.targetY = 0;
  }

  const glassCards = document.querySelectorAll(glassCardSelector);
  const projectsSection = document.getElementById("horizons");
  if (glassCards.length || projectsSection) {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          visibleGlass.add(target);
        } else {
          visibleGlass.delete(target);
          target.style.removeProperty("--particle-glows");
        }
      }
      if (reducedMotion.matches && !document.hidden) paint();
    });
    const observedGlass = new Set(glassCards);
    for (const card of observedGlass) observer.observe(card);

    if (projectsSection) {
      new MutationObserver(() => {
        for (const card of observedGlass) {
          if (card.isConnected) continue;
          observer.unobserve(card);
          visibleGlass.delete(card);
          observedGlass.delete(card);
        }
        for (const card of projectsSection.querySelectorAll(".project-deck__face")) {
          if (observedGlass.has(card)) continue;
          observedGlass.add(card);
          observer.observe(card);
        }
      }).observe(projectsSection, { childList: true, subtree: true });
    }
  }

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reducedMotion.matches || !width || !height) return;
    cursor.targetX = event.clientX / width * 2 - 1;
    cursor.targetY = event.clientY / height * 2 - 1;
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", resetCursor);
  window.addEventListener("blur", resetCursor);
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", updatePlayback);
  reducedMotion.addEventListener("change", updatePlayback);
  resize();
  updatePlayback();
})();
