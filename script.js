const D365_ADSET2_URL = "https://dangal365track.com/tmphmineh";

function handleJoin() {
  window.location.href = D365_ADSET2_URL;
}

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");

  const handleScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 16) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  const revealTargets = document.querySelectorAll(".reveal, .feature-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el, index) => {
    const delay = el.classList.contains("feature-card")
      ? (index % 4) * 90
      : Math.min(index * 70, 350);
    el.style.transitionDelay = `${delay}ms`;
    observer.observe(el);
  });
});
