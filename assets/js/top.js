if ("IntersectionObserver" in window &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const revealTargets = document.querySelectorAll([
    ".site-header > .header-inner",
    ".hero-inner",
    ".problems-inner > :not(.problems-cards), .problems-cards > li",
    ".top-about-inner",
    ".top-services-inner",
    ".top-staff-content",
    ".top-safety-content",
    ".top-faq-inner",
    ".top-audiences-list",
    ".top-news-inner",
    ".top-contact-content",
    ".site-footer-inner",
  ].join(", "));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) reveal(target);
    });
  }, { rootMargin: "0px 0px -64px 0px" });

  function reveal(target) {
    target.classList.replace("top-reveal-pending", "top-reveal-visible");
    revealObserver.unobserve(target);
  }

  revealTargets.forEach((target) => {
    target.classList.add("top-reveal-pending");
    target.addEventListener("focusin", () => reveal(target), { once: true });
    revealObserver.observe(target);
  });
}
