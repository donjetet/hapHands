"use strict";

function includeHTML(callback) {
  const elements = document.querySelectorAll("[data-include]");
  let remaining = elements.length;

  if (remaining === 0) {
    if (typeof callback === "function") callback();
    return;
  }

  elements.forEach(async (el) => {
    const file = el.getAttribute("data-include");
    try {
      const res = await fetch(file);
      if (!res.ok) throw new Error(`Failed to load ${file}`);
      el.innerHTML = await res.text();
    } catch (err) {
      console.error(err);
      el.innerHTML = `<div style="color:red">Error loading ${file}</div>`;
    } finally {
      remaining--;
      if (remaining === 0 && typeof callback === "function") {
        callback();
      }
    }
  });
}

// Fade in images as they load — prevents the dark-flash flicker
function initImageFadeIn() {
  document.querySelectorAll(".img-cover").forEach((img) => {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("loaded"));
      img.addEventListener("error", () => img.classList.add("loaded")); // still show on error
    }
  });
}

// Fade in gallery cards that use CSS background-image
function initGalleryCardFadeIn() {
  document.querySelectorAll(".gallery-card[style*='background-image']").forEach((card) => {
    const match = card.style.backgroundImage.match(/url\(["']?(.+?)["']?\)/);
    if (!match) {
      card.classList.add("loaded");
      return;
    }
    const img = new Image();
    img.onload = () => card.classList.add("loaded");
    img.onerror = () => card.classList.add("loaded");
    img.src = match[1];
  });
}

// Animate elements into view as the user scrolls
function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".hero-content, .hero .wrapper, " +
    ".about-banner, .about-content, " +
    ".collection-card, " +
    ".feature-list li, .feature-content .h2, .feature-content .section-text, " +
    ".testi-card, " +
    ".blog-card, " +
    ".gallery-card"
  );

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    const mod = i % 3;
    if (mod === 1) el.classList.add("reveal-delay-1");
    if (mod === 2) el.classList.add("reveal-delay-2");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

window.addEventListener("DOMContentLoaded", () => {
  initImageFadeIn();
  initGalleryCardFadeIn();

  includeHTML(() => {
    const addEventOnElements = function (elements, eventType, callback) {
      for (let i = 0, len = elements.length; i < len; i++) {
        elements[i].addEventListener(eventType, callback);
      }
    };

    const navbar = document.querySelector("[data-navbar]");
    const navTogglers = document.querySelectorAll("[data-nav-toggler]");
    const overlay = document.querySelector("[data-overlay]");

    const toggleNav = function () {
      navbar.classList.toggle("active");
      overlay.classList.toggle("active");
    };

    addEventOnElements(navTogglers, "click", toggleNav);

    const header = document.querySelector("[data-header]");

    const headerActive = function () {
      if (window.scrollY > 100) {
        header.classList.add("active");
      } else {
        header.classList.remove("active");
      }
    };

    window.addEventListener("scroll", headerActive);
    headerActive(); // run once on load in case page is already scrolled

    initScrollReveal();
  });
});
