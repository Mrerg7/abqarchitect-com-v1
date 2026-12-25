const EMAIL = "sales@desertrich.com";

function onClick(event: Event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const copyEmail = target.closest<HTMLButtonElement>("[data-copy-email]");
  if (copyEmail) {
    const label = copyEmail.querySelector("[data-label]");
    navigator.clipboard
      .writeText(EMAIL)
      .then(() => {
        if (label) {
          const previous = label.textContent;
          label.textContent = "Copied";
          window.setTimeout(() => {
            label.textContent = previous;
          }, 1800);
        }
      })
      .catch(() => {
        window.location.href = `mailto:${EMAIL}?subject=Offer%3A%20abqarchitect.com`;
      });
  }

  if (target.closest("#mobile-menu a")) {
    const menu = document.getElementById("mobile-menu");
    if (menu instanceof HTMLDetailsElement) menu.open = false;
  }
}

export function initSite() {
  document.addEventListener("click", onClick);

  const nav = document.getElementById("nav");
  if (nav) {
    const paint = () => nav.classList.toggle("nav-scrolled", window.scrollY > 24);
    paint();
    window.addEventListener("scroll", paint, { passive: true });
  }

  const bar = document.getElementById("mobile-cta");
  const acquire = document.getElementById("acquire");
  if (bar && acquire && "IntersectionObserver" in window) {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        bar.classList.toggle("is-hidden", entry.isIntersecting);
      },
      { threshold: 0.2 },
    );
    watcher.observe(acquire);
  }
}
