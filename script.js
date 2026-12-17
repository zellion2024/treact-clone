// Treact Clone — script.js
// Mobile menu toggle + smooth scrolling for anchor links.

(function () {
  "use strict";

  /* ---------- Mobile menu toggle ---------- */
  var toggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("navMobile");

  function closeMenu() {
    if (!toggle || !mobileMenu) return;
    toggle.classList.remove("nav__toggle--open");
    mobileMenu.classList.remove("nav__mobile--open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  function toggleMenu() {
    if (!toggle || !mobileMenu) return;
    var isOpen = mobileMenu.classList.toggle("nav__mobile--open");
    toggle.classList.toggle("nav__toggle--open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }

  if (toggle && mobileMenu) {
    toggle.addEventListener("click", toggleMenu);

    // Close the menu as soon as any link inside it is clicked.
    var mobileLinks = mobileMenu.querySelectorAll("a");
    mobileLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Close the menu if the viewport grows past the mobile breakpoint.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1024) {
        closeMenu();
      }
    });
  }

  /* ---------- Smooth scroll for anchor links ---------- */
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var href = link.getAttribute("href");

      if (href === "#") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      var target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (window.history && window.history.pushState) {
          window.history.pushState(null, "", href);
        }
      }
    });
  });

  /* ---------- Hero email form (demo only) ---------- */
  var heroForm = document.querySelector(".hero__form");
  if (heroForm) {
    heroForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = heroForm.querySelector(".hero__input");
      if (input && input.value.trim() !== "") {
        input.value = "";
        input.placeholder = "Thanks for getting started!";
      }
    });
  }
})();
