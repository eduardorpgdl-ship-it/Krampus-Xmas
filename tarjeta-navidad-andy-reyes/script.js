/* ==========================================================================
   CONFIGURACIÓN DE ENLACES — KINETRA DIGITAL
   Reemplaza estos valores con los enlaces reales antes de subir a GitHub Pages.
   ========================================================================== */
const KINETRA_CONFIG = {
  websiteUrl: "https://kinetradigital.mx",
  instagramUrl: "https://instagram.com/kinetradigital.mx",
  // Número de WhatsApp con código de país de México (52) + 10 dígitos
  whatsappNumber: "523347662301",
  whatsappMessage:
    "¡Hola Kinetra Digital! Vi la tarjeta navideña de Andy Reyes y me gustaría cotizar un proyecto digital."
};

(() => {
  const coverStage = document.getElementById("cover-stage");
  const cardStage = document.getElementById("card-stage");
  const openBtn = document.getElementById("open-card-btn");
  const replayCoverBtn = document.getElementById("replay-cover-btn");
  const replayTextBtn = document.getElementById("replay-text-btn");
  const audioToggleBtn = document.getElementById("audio-toggle-btn");
  const audioStatusText = document.getElementById("audio-status-text");
  const bgAudio = document.getElementById("bg-audio");

  // 1. Aplicar enlaces de Kinetra Digital
  function applyKinetraLinks() {
    const webUrl = KINETRA_CONFIG.websiteUrl;
    const igUrl = KINETRA_CONFIG.instagramUrl;
    const waUrl = `https://wa.me/${KINETRA_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      KINETRA_CONFIG.whatsappMessage
    )}`;

    const logoLink = document.getElementById("kinetra-logo-link");
    const webBtn = document.getElementById("btn-web");
    const igBtn = document.getElementById("btn-instagram");
    const waBtn = document.getElementById("btn-whatsapp");

    if (logoLink) logoLink.href = webUrl;
    if (webBtn) webBtn.href = webUrl;
    if (igBtn) igBtn.href = igUrl;
    if (waBtn) waBtn.href = waUrl;
  }

  // 2. Estado visual del botón de audio
  function syncAudioUI(playing) {
    if (!audioToggleBtn || !audioStatusText) return;
    audioToggleBtn.classList.toggle("is-playing", playing);
    audioToggleBtn.setAttribute("aria-pressed", String(playing));
    audioStatusText.textContent = playing ? "Sonando" : "Silencio";
  }

  function startAudio() {
    if (!bgAudio) return;
    bgAudio.volume = 1;
    const playPromise = bgAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => syncAudioUI(true))
        .catch(() => {
          // Si el navegador bloquea el audio, permite al usuario activarlo manualmente
          syncAudioUI(false);
        });
    } else {
      syncAudioUI(!bgAudio.paused);
    }
  }

  // 3. Disparar (o repetir) la animación de caída + rebote del texto
  function triggerTextBounce() {
    cardStage.classList.remove("animate-text");
    // Forzar reflow para reiniciar las animaciones CSS limpiamente
    void cardStage.offsetWidth;
    cardStage.classList.add("animate-text");
  }

  // 4. Abrir la tarjeta desde la portada Krampus
  let isOpened = false;

  function openCard(event) {
    if (isOpened) return;
    isOpened = true;

    // Iniciar música inmediatamente dentro del gesto de tap (compatible iOS/Android)
    startAudio();

    // Estallido festivo de chispas en el centro del botón
    const rect = openBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    spawnBurst(cx, cy, 42);

    // Transición suave de portada -> tarjeta
    coverStage.classList.add("is-opening");
    document.body.classList.remove("is-locked");

    window.setTimeout(() => {
      cardStage.classList.add("is-visible");
      cardStage.setAttribute("aria-hidden", "false");
      triggerTextBounce();
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 220);

    window.setTimeout(() => {
      coverStage.classList.add("is-hidden");
    }, 900);
  }

  function backToCover() {
    isOpened = false;
    coverStage.classList.remove("is-hidden");
    // Forzar reflow antes de quitar is-opening
    void coverStage.offsetWidth;
    coverStage.classList.remove("is-opening");

    cardStage.classList.remove("is-visible", "animate-text");
    cardStage.setAttribute("aria-hidden", "true");
    document.body.classList.add("is-locked");

    if (bgAudio) {
      bgAudio.pause();
      bgAudio.currentTime = 0;
      syncAudioUI(false);
    }
  }

  openBtn?.addEventListener("click", openCard);
  replayCoverBtn?.addEventListener("click", backToCover);
  replayTextBtn?.addEventListener("click", () => {
    triggerTextBounce();
    const rect = replayTextBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top, 18);
  });

  audioToggleBtn?.addEventListener("click", () => {
    if (!bgAudio) return;
    if (bgAudio.paused) {
      startAudio();
    } else {
      bgAudio.pause();
      syncAudioUI(false);
    }
  });

  bgAudio?.addEventListener("play", () => syncAudioUI(true));
  bgAudio?.addEventListener("pause", () => syncAudioUI(false));

  // ========================================================================
  // SISTEMA DE PARTÍCULAS (NIEVE + BRASAS NAVIDEÑAS + CHISPAS AL ABRIR)
  // ========================================================================
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  const flakes = [];
  const embers = [];
  const burstParticles = [];

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    flakes.length = 0;
    embers.length = 0;

    const flakeCount = width < 520 ? 36 : 58;
    const emberCount = width < 520 ? 14 : 22;

    for (let i = 0; i < flakeCount; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 2.4,
        vy: 0.45 + Math.random() * 1.05,
        vx: (Math.random() - 0.5) * 0.4,
        wobble: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.55
      });
    }

    for (let i = 0; i < emberCount; i++) {
      embers.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.1 + Math.random() * 2.1,
        vy: -(0.35 + Math.random() * 0.85),
        vx: (Math.random() - 0.5) * 0.5,
        alpha: 0.28 + Math.random() * 0.62,
        hue: Math.random() > 0.45 ? "rgba(245, 176, 65," : "rgba(225, 29, 37,"
      });
    }
  }

  function spawnBurst(x, y, count = 36) {
    if (prefersReducedMotion || !ctx) return;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 2.2 + Math.random() * 5.8;
      const palette = ["#FFE699", "#F5B041", "#FF3B3F", "#FFFFFF"];
      burstParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.6 + Math.random() * 2.8,
        life: 1,
        decay: 0.018 + Math.random() * 0.018,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  function renderFX() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Copos de nieve
    for (const f of flakes) {
      f.wobble += 0.016;
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.wobble) * 0.28;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x < -8) f.x = width + 8;
      if (f.x > width + 8) f.x = -8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    }

    // Brasas rojas y doradas
    for (const e of embers) {
      e.y += e.vy;
      e.x += e.vx + Math.sin(e.y * 0.02) * 0.25;

      if (e.y < -10) {
        e.y = height + 10;
        e.x = Math.random() * width;
      }

      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = `${e.hue} ${e.alpha})`;
      ctx.fill();
    }

    // Chispas de estallido al abrir
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.07; // ligera gravedad
      p.vx *= 0.985;
      p.life -= p.decay;

      if (p.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(renderFX);
  }

  // Inicialización
  document.body.classList.add("is-locked");
  applyKinetraLinks();

  if (!prefersReducedMotion && canvas && ctx) {
    resizeCanvas();
    initParticles();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initParticles();
    });
    requestAnimationFrame(renderFX);
  }
})();
