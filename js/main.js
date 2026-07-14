(function () {
  "use strict";

  // Create starfield
  function createStarfield() {
    var starfield = document.createElement("div");
    starfield.className = "starfield";
    document.body.insertBefore(starfield, document.body.firstChild);

    var starCount = Math.min(Math.floor(window.innerWidth / 8), 200);
    
    for (var i = 0; i < starCount; i++) {
      var star = document.createElement("div");
      star.className = "star";
      
      var size = Math.random();
      if (size < 0.5) {
        star.classList.add("small");
      } else if (size < 0.8) {
        star.classList.add("medium");
      } else {
        star.classList.add("large");
      }
      
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.animationDelay = Math.random() * 3 + "s";
      
      starfield.appendChild(star);
    }
  }

  // Initialize starfield
  createStarfield();

  // Year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Menu
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".site-nav");

  if (!menuBtn || !nav) return;

  function setMenuOpen(open) {
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuBtn.addEventListener("click", function () {
    setMenuOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });
})();
