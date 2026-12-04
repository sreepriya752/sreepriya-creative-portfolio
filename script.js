const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

// Pause the featured loop when it is outside the viewport to save resources.
const featuredVideo = document.querySelector(".hero-frame video");
if ("IntersectionObserver" in window && featuredVideo) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      featuredVideo.play().catch(() => {});
    } else {
      featuredVideo.pause();
    }
  }, { threshold: 0.15 });
  observer.observe(featuredVideo);
}
