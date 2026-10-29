// =========================================================
// USJA — script principal (vanilla JS, sans dépendance)
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Défilement fiable vers l'ancre au chargement direct ----------
     Un chargement direct sur une URL#ancre (lien partagé, retour navigateur)
     peut atterrir au mauvais endroit si les images ne sont pas encore
     chargées au moment du saut natif du navigateur. On refait le saut une
     fois la page stabilisée. */
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      window.addEventListener("load", () => {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "instant", block: "start" });
        }, 350);
      });
    }
  }

  /* ---------- Année dynamique dans le pied de page ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- En-tête : fond au scroll ---------- */
  const header = document.getElementById("siteHeader");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Navigation mobile ---------- */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Apparition au scroll ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Galerie / lightbox ---------- */
  const cards = Array.from(document.querySelectorAll("[data-lightbox]"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const btnClose = document.getElementById("lightboxClose");
  const btnPrev = document.getElementById("lightboxPrev");
  const btnNext = document.getElementById("lightboxNext");

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const card = cards[currentIndex];
    lightboxImg.src = card.dataset.full || card.querySelector("img").src;
    lightboxImg.alt = card.querySelector("img").alt || "";
    lightboxCaption.textContent = card.dataset.caption || "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function showRelative(delta) {
    currentIndex = (currentIndex + delta + cards.length) % cards.length;
    openLightbox(currentIndex);
  }

  if (lightbox && cards.length) {
    cards.forEach((card, index) => {
      card.addEventListener("click", () => openLightbox(index));
    });

    btnClose.addEventListener("click", closeLightbox);
    btnPrev.addEventListener("click", () => showRelative(-1));
    btnNext.addEventListener("click", () => showRelative(1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showRelative(-1);
      if (e.key === "ArrowRight") showRelative(1);
    });
  }
});
