// Progressive enhancement only: the site works without JavaScript.
(function () {
  var root = document.documentElement;
  root.classList.add("js");


  document.addEventListener("DOMContentLoaded", function () {
    // Mobile menu toggle.
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      // Escape closes the open menu and returns focus to the button.
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("open")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.focus();
        }
      });
    }

    // Remember the language only when the visitor picks it in the switcher,
    // so visiting the English-only 404 page does not overwrite their choice.
    document.querySelectorAll("a[data-lang]").forEach(function (a) {
      a.addEventListener("click", function () {
        try { localStorage.setItem("lang", a.dataset.lang); } catch (e) {}
      });
    });

    // Reveal-on-scroll animation.
    var items = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
        });
      }, { threshold: 0.1 });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add("visible"); });
    }

    // Contact form: validate, then hand off to the visitor's e-mail app. Nothing is sent to a server.
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = form.elements.name, msg = form.elements.message;
      var n = name.value.trim(), m = msg.value.trim();
      var okName = n.length >= 2 && n.length <= 60;
      var okMsg = m.length >= 10 && m.length <= 1000;
      setError(name, "cf-name-err", okName ? "" : form.dataset.errName);
      setError(msg, "cf-message-err", okMsg ? "" : form.dataset.errMessage);
      if (!okName) { name.focus(); return; }
      if (!okMsg) { msg.focus(); return; }
      var href = "mailto:" + form.dataset.email +
        "?subject=" + encodeURIComponent(form.dataset.subject + " — " + n) +
        "&body=" + encodeURIComponent(m);
      document.getElementById("cf-status").textContent = form.dataset.ok;
      window.location.href = href;
    });
  });

  function setError(field, id, text) {
    document.getElementById(id).textContent = text;
    field.setAttribute("aria-invalid", text ? "true" : "false");
  }
})();
