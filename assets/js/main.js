/* ---------- navigation, reveal, form ---------- */
(function () {
  document.documentElement.classList.add("js");

  // mobile menu
  var burger = document.querySelector(".burger");
  var links = document.querySelector(".navlinks");
  if (burger && links) {
    burger.addEventListener("click", function () {
      links.classList.toggle("open");
      burger.setAttribute("aria-expanded", links.classList.contains("open") ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") links.classList.remove("open");
    });
  }

  // active nav item
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navlinks a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href) return;
    if (href === path || (path === "" && href === "index.html")) a.classList.add("active");
  });

  // scroll reveal
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }
  // failsafe：无论观察器是否触发，1 秒后全部显示，避免内容永久不可见
  setTimeout(function () {
    items.forEach(function (el) { el.classList.add("in"); });
  }, 1000);

  // year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // demo form
  var form = document.querySelector("form[data-demo]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = form.querySelectorAll("[required]");
      var ok = true;
      required.forEach(function (f) {
        if (!f.value.trim()) { f.style.borderColor = "#DC2626"; ok = false; }
        else { f.style.borderColor = ""; }
      });
      if (!ok) return;
      var msg = form.querySelector(".form-msg");
      if (msg) {
        msg.classList.add("ok");
        msg.textContent = (document.documentElement.lang === "en")
          ? "Recorded. This local demo does not send mail yet — it will once a backend is connected."
          : "已记录。本地演示版本不会真正发送，接入后端后即可接收。";
        msg.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
    });
  }
})();
