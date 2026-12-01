const header = document.querySelector(".site-header");
const headerInner = header.querySelector(".header-inner");
const toggle = header.querySelector(".menu-toggle");
const menu = document.querySelector(".mobile-menu");
const compactHeader = window.matchMedia("(max-width: 1023px)");

function closeMenu(restoreFocus = true) {
  if (!menu.open) return;
  menu.close();
  header.append(headerInner);
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "メニューを開く");
  if (restoreFocus && compactHeader.matches) toggle.focus({ preventScroll: true });
}

toggle.addEventListener("click", () => {
  if (menu.open) {
    closeMenu();
    return;
  }

  menu.append(headerInner);
  toggle.setAttribute("aria-expanded", "true");
  toggle.setAttribute("aria-label", "メニューを閉じる");
  menu.showModal();
  toggle.focus();
});

menu.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeMenu();
});
compactHeader.addEventListener("change", () => closeMenu());

const services = document.querySelector(".services-nav");
const servicesTrigger = services.querySelector(".services-trigger");
const hoverPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const scrollThreshold = 40;

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY >= scrollThreshold);
}
window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("pageshow", updateHeader);
updateHeader();

function setServicesOpen(open) {
  services.classList.toggle("is-open", open);
  servicesTrigger.setAttribute("aria-expanded", String(open));
}

services.addEventListener("pointerenter", () => {
  if (hoverPointer.matches && !compactHeader.matches) setServicesOpen(true);
});
services.addEventListener("pointerleave", () => {
  if (hoverPointer.matches) setServicesOpen(false);
});
servicesTrigger.addEventListener("click", (event) => {
  if (event.detail > 0 && hoverPointer.matches) {
    setServicesOpen(true);
    return;
  }
  setServicesOpen(servicesTrigger.getAttribute("aria-expanded") !== "true");
});
services.addEventListener("focusout", (event) => {
  if (!services.contains(event.relatedTarget)) setServicesOpen(false);
});
services.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setServicesOpen(false);
});
document.addEventListener("pointerdown", (event) => {
  if (!services.contains(event.target)) setServicesOpen(false);
});
compactHeader.addEventListener("change", () => setServicesOpen(false));

headerInner.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.open) {
      const target = document.getElementById(link.hash.slice(1));
      closeMenu(false);
      const heading = target?.querySelector("h2, h3") ?? target;
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
    setServicesOpen(false);
  });
});
if (typeof menu.showModal === "function") header.classList.add("menu-ready");

const footerGroups = document.querySelectorAll(".site-footer-nav details");
const desktopFooter = window.matchMedia("(min-width: 769px)");

function updateFooterGroups() {
  footerGroups.forEach((group) => {
    const summary = group.querySelector("summary");
    summary.inert = desktopFooter.matches;
    group.open = desktopFooter.matches;
  });
}

desktopFooter.addEventListener("change", updateFooterGroups);
updateFooterGroups();

