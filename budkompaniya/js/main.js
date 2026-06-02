/* ===== БудМайстер — інтерактив ===== */
document.addEventListener("DOMContentLoaded", function () {

  /* --- Мобільне меню (бургер) --- */
  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  /* --- Анімація лічильників статистики --- */
  const counters = document.querySelectorAll(".stat .num[data-target]");
  if (counters.length) {
    const animate = (el) => {
      const target = +el.dataset.target;
      const suffix = el.dataset.suffix || "";
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const timer = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(timer); }
        el.textContent = cur + suffix;
      }, 25);
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { animate(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => obs.observe(c));
  }

  /* --- Фільтр проєктів у галереї --- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".gallery .project");
  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const cat = btn.dataset.filter;
        projects.forEach((p) => {
          const show = cat === "all" || p.dataset.category === cat;
          p.style.display = show ? "block" : "none";
        });
      });
    });
  }

  /* --- Валідація та відправка форми --- */
  const form = document.querySelector("#contact-form");
  if (form) {
    const success = document.querySelector(".form-success");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;

      const checkField = (name, test) => {
        const field = form.querySelector('[name="' + name + '"]').closest(".field");
        const value = form.querySelector('[name="' + name + '"]').value.trim();
        if (!test(value)) { field.classList.add("invalid"); valid = false; }
        else { field.classList.remove("invalid"); }
      };

      checkField("name", (v) => v.length >= 2);
      checkField("phone", (v) => /^[\d\s()+\-]{7,}$/.test(v));
      checkField("email", (v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      checkField("message", (v) => v.length >= 5);

      if (valid) {
        form.reset();
        if (success) {
          success.classList.add("show");
          success.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => success.classList.remove("show"), 6000);
        }
      }
    });

    form.querySelectorAll("input, textarea").forEach((inp) => {
      inp.addEventListener("input", () => inp.closest(".field").classList.remove("invalid"));
    });
  }

  /* --- Підсвічування активного пункту меню за поточною сторінкою --- */
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
  });

  /* --- Кнопка "нагору" --- */
  const toTop = document.querySelector("#to-top");
  if (toTop) {
    window.addEventListener("scroll", () => {
      toTop.style.display = window.scrollY > 500 ? "grid" : "none";
    });
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* --- Рік у футері --- */
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
});
