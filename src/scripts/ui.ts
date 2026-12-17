// Header line on scroll, mobile menu, mobile action dock. Content works without this script.
const header = document.querySelector<HTMLElement>("[data-header]");
const hero = document.getElementById("hero");
const dock = document.querySelector<HTMLElement>("[data-dock]");

// Header: a hairline appears once the page has scrolled (motion 5).
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Mobile dock: slides in once the hero has left the screen (motion 5).
if (dock && hero && "IntersectionObserver" in window) {
  const setDock = (show: boolean) => {
    dock.classList.toggle("is-shown", show);
    dock.toggleAttribute("inert", !show);
  };
  const check = () => setDock(hero.getBoundingClientRect().bottom <= 0);
  check();
  new IntersectionObserver(check, { threshold: [0, 0.01] }).observe(hero);
  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("resize", check, { passive: true });
}

// Menu: one button, full-screen panel, Esc and anchor clicks close it, focus returns to the button.
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
const label = document.querySelector<HTMLElement>("[data-menu-label]");
if (toggle && menu) {
  const setOpen = (open: boolean, returnFocus = false) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    document.documentElement.classList.toggle("menu-open", open);
    if (label) label.textContent = open ? "Закрити" : "Меню";
    if (open) menu.querySelector<HTMLElement>("a")?.focus();
    else if (returnFocus) toggle.focus();
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setOpen(false, true);
  });
  window.matchMedia("(min-width: 75rem)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });
}
