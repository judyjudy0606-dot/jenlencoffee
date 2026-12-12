const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-navigation");
const navigationLinks = document.querySelectorAll(".primary-navigation a");
const faqQuestions = document.querySelectorAll(".faq-question");
const backToTop = document.querySelector(".back-to-top");

function setNavigationOpen(isOpen) {
  if (!menuToggle || !primaryNavigation) return;

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "關閉導覽選單" : "開啟導覽選單");
  primaryNavigation.classList.toggle("is-open", isOpen);
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setNavigationOpen(!isOpen);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setNavigationOpen(false);
});

faqQuestions.forEach((question) => {
  const answerId = question.getAttribute("aria-controls");
  const answer = answerId ? document.getElementById(answerId) : null;
  if (!answer) return;

  answer.hidden = false;
  answer.setAttribute("aria-hidden", "true");

  question.addEventListener("click", () => {
    const isExpanded = question.getAttribute("aria-expanded") === "true";
    question.setAttribute("aria-expanded", String(!isExpanded));
    answer.setAttribute("aria-hidden", String(isExpanded));
    answer.classList.toggle("is-open", !isExpanded);
  });
});

const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window) {
  const hero = document.querySelector(".hero");

  if (hero && backToTop) {
    const topButtonObserver = new IntersectionObserver(([entry]) => {
      const hasScrolledPastHero = entry.boundingClientRect.bottom < 0;
      backToTop.classList.toggle("is-hidden", !hasScrolledPastHero);
    });

    topButtonObserver.observe(hero);
  }

  if (!reducedMotionPreference.matches) {
    const revealTargets = document.querySelectorAll(
      ".about, .menu-section, .features, .gallery-section, .faq-section, .contact-section"
    );
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -24px 0px"
    });

    revealTargets.forEach((section) => {
      section.classList.add("reveal-on-scroll");
      revealObserver.observe(section);
    });

    document.documentElement.classList.add("motion-enabled");
  }
} else if (backToTop) {
  backToTop.classList.remove("is-hidden");
}
