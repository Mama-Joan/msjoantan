(function () {
  var config = window.PORTFOLIO || {};
  var menu = document.querySelector(".menu-toggle");
  var nav = document.getElementById("navigation");

  function closeMenu() {
    if (!menu || !nav) return;
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "Menu ☰";
  }

  if (menu && nav) {
    menu.addEventListener("click", function () {
      var open = menu.getAttribute("aria-expanded") === "true";
      menu.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
      menu.textContent = open ? "Menu ☰" : "Close ×";
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  // Highlight the current top-level navigation group as readers scroll.
  if (nav) {
    var links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    var sections = Array.from(document.querySelectorAll('main > section[id]'));
    var sectionGroups = { enterprise: "work" };
    var navFrame = false;

    function updateActiveNav() {
      navFrame = false;
      var header = document.querySelector("header");
      var threshold = (header ? header.offsetHeight : 0) + 24;
      var current = "";
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= threshold) {
          current = sectionGroups[section.id] || section.id;
        }
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        current = "contact";
      }
      links.forEach(function (link) {
        if (link.hash === "#" + current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    function queueActiveNav() {
      if (!navFrame) {
        navFrame = true;
        window.requestAnimationFrame(updateActiveNav);
      }
    }

    window.addEventListener("scroll", queueActiveNav, { passive: true });
    window.addEventListener("resize", queueActiveNav);
    window.addEventListener("load", queueActiveNav);
    queueActiveNav();
  }

  function applyPhoto(selector, src, alt) {
    if (!src) return;
    var slot = document.querySelector(selector);
    if (!slot || slot.querySelector("img")) return;
    slot.classList.add("has-photo");
    var img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    slot.appendChild(img);
  }

  applyPhoto(".portrait", config.portraitSrc, "Portrait of Joan Tan");
  applyPhoto(".photo-slot.family", config.travelPhotoSrc, "Personal travel photograph");
  applyPhoto(".photo-slot.notes", config.notesPhotoSrc, "Notes, sketches or workspace");

  var liveLink = document.querySelector("[data-live-app]");
  if (liveLink && config.readySetRoamUrl) {
    liveLink.href = config.readySetRoamUrl;
  }

  var contactBody = document.getElementById("contact-detail-body");
  if (contactBody) {
    var bits = [];
    if (config.publicEmail) {
      bits.push('<p><a class="link" href="mailto:' + config.publicEmail + '">' + config.publicEmail + "</a></p>");
    }
    if (config.linkedInUrl) {
      bits.push('<p><a class="link" href="' + config.linkedInUrl + '" target="_blank" rel="noopener noreferrer">LinkedIn profile</a></p>');
    }
    if (bits.length) {
      contactBody.innerHTML = bits.join("");
    }
  }

  var lastTrigger = null;
  document.querySelectorAll("[data-dialog]").forEach(function (button) {
    button.addEventListener("click", function () {
      var dialog = document.querySelector("dialog#" + button.dataset.dialog);
      if (!dialog) return;
      lastTrigger = button;
      dialog.showModal();
      var close = dialog.querySelector(".dialog-close");
      if (close) close.focus();
    });
  });

  document.querySelectorAll("dialog").forEach(function (dialog) {
    var close = dialog.querySelector(".dialog-close");
    if (close) {
      close.addEventListener("click", function () {
        dialog.close();
      });
    }
    dialog.addEventListener("click", function (event) {
      var rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
        dialog.close();
      }
    });
    dialog.addEventListener("close", function () {
      if (lastTrigger) lastTrigger.focus();
    });
  });
})();
