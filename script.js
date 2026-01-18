// ====== MENU MOBILE ======
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");

if (hamburger && mobileNav) {
  hamburger.addEventListener("click", () => {
    const opened = mobileNav.style.display === "block";
    mobileNav.style.display = opened ? "none" : "block";
    hamburger.setAttribute("aria-expanded", String(!opened));
  });

  mobileNav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobileNav.style.display = "none";
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

// ====== ANO NO RODAPÉ ======
document.getElementById("year").textContent = new Date().getFullYear();

// ====== LINK HOTMART EM UM LUGAR SÓ ======
// Cole aqui seu link real (vai atualizar todos os botões automaticamente)
const HOTMART_LINK = "https://pay.hotmart.com/T103932765U";

// aplica o link em todos com classe js-hotmart-link
document.querySelectorAll(".js-hotmart-link").forEach(a => a.setAttribute("href", HOTMART_LINK));

// ====== CONTADOR (OFERTA) ======
// Modo recomendado: contador "evergreen" (reinicia por visitante e fica salvo)
// Você pode trocar OFFER_MINUTES para 30, 60, 120 etc.
const OFFER_MINUTES = 60; // 60 min de oferta por visitante
const STORAGE_KEY = "fd_offer_deadline_v1";

function pad2(n){ return String(n).padStart(2,"0"); }

function getDeadline() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const now = Date.now();

  if (saved) {
    const dl = Number(saved);
    if (!Number.isNaN(dl) && dl > now) return dl;
  }

  const newDeadline = now + OFFER_MINUTES * 60 * 1000;
  localStorage.setItem(STORAGE_KEY, String(newDeadline));
  return newDeadline;
}

const deadline = getDeadline();

const elH = document.getElementById("cd-h");
const elM = document.getElementById("cd-m");
const elS = document.getElementById("cd-s");

const el2H = document.getElementById("cd2-h");
const el2M = document.getElementById("cd2-m");
const el2S = document.getElementById("cd2-s");

function setCountdown(hh, mm, ss){
  if (elH) elH.textContent = hh;
  if (elM) elM.textContent = mm;
  if (elS) elS.textContent = ss;

  if (el2H) el2H.textContent = hh;
  if (el2M) el2M.textContent = mm;
  if (el2S) el2S.textContent = ss;
}

function tickCountdown(){
  const now = Date.now();
  let diff = Math.max(0, deadline - now);

  const totalSeconds = Math.floor(diff / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  setCountdown(pad2(h), pad2(m), pad2(s));

  // Quando terminar, você pode:
  // 1) manter em 00:00:00; ou
  // 2) reiniciar; ou
  // 3) esconder “oferta” e mostrar preço cheio
  if (diff <= 0) {
    setCountdown("00","00","00");
    // exemplo opcional: mostrar preço cheio
    // document.getElementById("priceValue").textContent = "79";
  }
}

tickCountdown();
setInterval(tickCountdown, 1000);

// ====== STICKY CTA (aparece depois que o usuário rola um pouco) ======
const stickyCta = document.getElementById("stickyCta");
const showAfterPx = 350;

function handleSticky(){
  if (!stickyCta) return;
  const y = window.scrollY || document.documentElement.scrollTop;

  if (y > showAfterPx) stickyCta.classList.add("is-visible");
  else stickyCta.classList.remove("is-visible");
}

window.addEventListener("scroll", handleSticky, { passive: true });
handleSticky();

// ====== SCROLL SUAVE PARA OFERTA (botões js-buy) ======
document.querySelectorAll(".js-buy").forEach(btn => {
  btn.addEventListener("click", (e) => {
    // Se for âncora (#oferta), faz scroll suave
    const href = btn.getAttribute("href");
    if (href && href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ====== FUNDO (PARTÍCULAS + LINHAS) ======
const canvas = document.getElementById("fx-bg");
const ctx = canvas.getContext("2d", { alpha: true });

let w, h, particles;

function resize() {
  w = canvas.width = window.innerWidth * devicePixelRatio;
  h = canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  const count = Math.min(140, Math.floor((window.innerWidth * window.innerHeight) / 12000));
  particles = Array.from({ length: count }, () => makeParticle());
}

function makeParticle() {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    r: (Math.random() * 1.6 + 0.6) * devicePixelRatio,
    vx: (Math.random() * 0.35 + 0.05) * devicePixelRatio,
    vy: (Math.random() * 0.25 + 0.05) * devicePixelRatio,
    a: Math.random() * 0.45 + 0.15,
    hue: Math.random() < 0.6 ? 200 : 260
  };
}

function draw() {
  ctx.clearRect(0, 0, w, h);

  const grd = ctx.createRadialGradient(w * 0.25, h * 0.2, 0, w * 0.25, h * 0.2, Math.max(w, h) * 0.55);
  grd.addColorStop(0, "rgba(42,168,255,0.10)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, w, h);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x > w + 20) p.x = -20;
    if (p.y > h + 20) p.y = -20;

    ctx.beginPath();
    ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, ${p.a})`;
    ctx.shadowBlur = 12 * devicePixelRatio;
    ctx.shadowColor = `hsla(${p.hue}, 90%, 70%, ${p.a})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.shadowBlur = 0;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i];
      const b = particles[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 140 * devicePixelRatio;

      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * 0.10;
        ctx.strokeStyle = `rgba(92,242,255,${alpha})`;
        ctx.lineWidth = 1 * devicePixelRatio;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
draw();
