document.addEventListener("DOMContentLoaded", () => {
  const NAV_OFFSET = 72;
  function smoothScrollTo(target) {
    let top = 0;
    if (target && target !== "top") {
      const el = typeof target === "string" ? document.querySelector(target) : target;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      top = window.pageYOffset + rect.top - NAV_OFFSET;
    }
    const start = window.pageYOffset;
    const distance = top - start;
    if (Math.abs(distance) < 2) return;
    const duration = Math.min(1200, Math.max(450, Math.abs(distance) * 0.55));
    const startTime = performance.now();
    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      window.scrollTo(0, start + distance * easeInOutCubic(t));
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function handleNavClick(e) {
    const a = e.currentTarget;
    const href = a.getAttribute("href") || "";
    const data = a.getAttribute("data-scroll");
    if (data === "top" || href === "#" || href === "#top") {
      e.preventDefault();
      smoothScrollTo("top");
      return;
    }
    if (href.startsWith("#") && href.length > 1) {
      e.preventDefault();
      smoothScrollTo(href);
    }
  }
  document.querySelectorAll('a[href^="#"], [data-scroll]').forEach((a) => {
    a.addEventListener("click", handleNavClick);
  });
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );
  reveals.forEach((el) => observer.observe(el));
  requestAnimationFrame(() => {
    document.querySelectorAll(".hero .reveal").forEach((el) => el.classList.add("visible"));
  });
  const dl = document.getElementById("dl-btn");
  if (dl) {
    dl.addEventListener("click", (e) => {
      e.preventDefault();
      const prev = dl.textContent;
      dl.textContent = "Próximamente";
      dl.style.opacity = "0.7";
      setTimeout(() => {
        dl.textContent = prev;
        dl.style.opacity = "1";
      }, 1800);
    });
  }
});
