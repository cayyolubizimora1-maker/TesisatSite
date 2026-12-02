// Bizim Ora Tesisat – sitenin etkileşimleri ve animasyonları
// Animasyonlar GSAP kütüphanesiyle yapılıyor (js klasöründe).
// "Hareketi azalt" ayarı açık olan ziyaretçilere animasyon gösterilmiyor.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1) Telefonda menüyü açıp kapatma
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  toggle.setAttribute("aria-label", open ? "Menüyü aç" : "Menüyü kapat");
  nav.classList.toggle("is-open", !open);
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menüyü aç");
    nav.classList.remove("is-open");
  }
});

// 2) Baba-oğul fotoğraf geçişi
const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".slide-dot"));
const pauseBtn = document.querySelector(".slide-pause");
let current = 0;
let timer = null;
let paused = reduceMotion;

function showSlide(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle("is-active", n === current));
  dots.forEach((d, n) => {
    d.classList.toggle("is-active", n === current);
    d.setAttribute("aria-pressed", String(n === current));
  });
}
function startTimer() {
  clearInterval(timer);
  if (!paused) timer = setInterval(() => showSlide(current + 1), 5500);
}
dots.forEach((d, n) => d.addEventListener("click", () => { showSlide(n); startTimer(); }));
pauseBtn.addEventListener("click", () => {
  paused = !paused;
  pauseBtn.classList.toggle("is-paused", paused);
  pauseBtn.setAttribute("aria-label", paused ? "Geçişi başlat" : "Geçişi durdur");
  startTimer();
});
if (reduceMotion) {
  pauseBtn.classList.add("is-paused");
  pauseBtn.setAttribute("aria-label", "Geçişi başlat");
}
startTimer();

// 3) Değişen kelime: "Su kaçağı tespiti için 7/24 buradayız."
const word = document.querySelector(".rotator-word");
if (word && !reduceMotion) {
  const words = word.dataset.words.split("|");
  let w = 0;
  setInterval(() => {
    word.classList.remove("is-in");
    word.classList.add("is-out");
    setTimeout(() => {
      w = (w + 1) % words.length;
      word.textContent = words[w];
      word.classList.remove("is-out");
      word.classList.add("is-in");
    }, 350);
  }, 2600);
}

// 4) Düğmeye tıklayınca su halkası
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("pointerdown", (e) => {
    if (reduceMotion) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const ring = document.createElement("span");
    ring.className = "ripple";
    ring.style.width = ring.style.height = size + "px";
    ring.style.left = e.clientX - r.left - size / 2 + "px";
    ring.style.top = e.clientY - r.top - size / 2 + "px";
    btn.appendChild(ring);
    ring.addEventListener("animationend", () => ring.remove());
  });
});

// 5) Kaydırma animasyonları (GSAP + ScrollTrigger)
//    İçerik varsayılan olarak görünür; sadece animasyon çalışabildiğinde gizlenip açılır.
window.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Açılış: başlık satırları aşağıdan kayarak gelir
    const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
    intro
      .from(".hero h1 .line > span", { yPercent: 110, duration: 1, stagger: 0.09 })
      .from(".hero .intro", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, "-=0.6")
      .from(".intro-photo .slides", { scale: 0.92, autoAlpha: 0, duration: 1 }, 0.2)
      .from(".hero-sticker", { scale: 0, rotation: -120, duration: 1, ease: "back.out(1.7)" }, 0.7);

    // Üstteki boru, sayfa kaydırıldıkça suyla dolar
    gsap.to(".pipe-fill", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 }
    });

    // Yardımcı: bir öğe ekrana her girdiğinde (aşağıdan ya da yukarıdan) "oynat",
    // ekrandan tamamen çıktığında "başa sar". Böylece animasyonlar tekrar tekrar görülür.
    const onView = (el, play, reset, start = "top 88%") => ScrollTrigger.create({
      trigger: el, start, end: "bottom top",
      onEnter: play, onEnterBack: play, onLeave: reset, onLeaveBack: reset
    });

    // Bölümler ekrana her girişte yumuşakça belirir
    gsap.set(".reveal", { autoAlpha: 0, y: 40 });
    ScrollTrigger.batch(".reveal", {
      start: "top 92%",
      end: "bottom top",
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out", overwrite: true }),
      onEnterBack: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out", overwrite: true }),
      onLeave: (batch) => gsap.set(batch, { autoAlpha: 0, y: 40, overwrite: true }),
      onLeaveBack: (batch) => gsap.set(batch, { autoAlpha: 0, y: 40, overwrite: true })
    });

    // Ekip kartları her girişte iki yandan gelir
    gsap.set(".reveal-left", { x: -60, autoAlpha: 0 });
    gsap.set(".reveal-right", { x: 60, autoAlpha: 0 });
    onView(".team",
      () => gsap.to(".reveal-left, .reveal-right", { x: 0, autoAlpha: 1, duration: 1, ease: "power3.out", overwrite: true }),
      () => { gsap.set(".reveal-left", { x: -60, autoAlpha: 0 }); gsap.set(".reveal-right", { x: 60, autoAlpha: 0 }); },
      "top 80%");

    // Hizmet ikonları her girişte yeniden oynar
    document.querySelectorAll(".svc-icon").forEach((icon) => {
      onView(icon, () => icon.classList.add("is-in"), () => icon.classList.remove("is-in"), "top 85%");
    });

    // "Sonrası" fotoğrafı kaydırdıkça soldan sağa açılır
    gsap.fromTo(".ba-after img",
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: ".ba", start: "top 80%", end: "center 45%", scrub: 0.5 } }
    );

    // Dükkân fotoğrafında hafif derinlik (parallax)
    gsap.fromTo(".about-photo img", { yPercent: -6, scale: 1.08 }, {
      yPercent: 6, scale: 1.08, ease: "none",
      scrollTrigger: { trigger: ".about-photo", start: "top bottom", end: "bottom top", scrub: true }
    });

    // Rakamlar her girişte sıfırdan sayarak yükselir
    document.querySelectorAll(".count").forEach((el) => {
      const to = parseFloat(el.dataset.to);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const obj = { v: 0 };
      const show = () => { el.textContent = obj.v.toFixed(decimals).replace(".", ","); };
      onView(el,
        () => gsap.fromTo(obj, { v: 0 }, { v: to, duration: 1.6, ease: "power2.out", onUpdate: show, overwrite: true }),
        () => { gsap.killTweensOf(obj); obj.v = 0; show(); },
        "top 90%");
    });
  });

  // Fotoğraflar ve yazı tipleri yüklenince konumları yeniden hesapla
  window.addEventListener("load", () => ScrollTrigger.refresh());
});

// 6) Alt bilgideki yılı otomatik güncelle
document.getElementById("yil").textContent = new Date().getFullYear();
