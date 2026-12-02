// Bizim Ora Tesisat – sitenin küçük etkileşimleri

// 1) Telefonda menüyü açıp kapatma
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  toggle.setAttribute("aria-label", open ? "Menüyü aç" : "Menüyü kapat");
  nav.classList.toggle("is-open", !open);
});

// Menüden bir bağlantıya basılınca menüyü kapat
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menüyü aç");
    nav.classList.remove("is-open");
  }
});

// 2) Alt bilgideki yılı otomatik güncelle
document.getElementById("yil").textContent = new Date().getFullYear();
