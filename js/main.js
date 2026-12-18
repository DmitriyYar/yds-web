"use strict";
const DEBUG = true; // true | false
const HIDE_SCROLL_OFFSET = 70;
const SHOW_SCROLL_OFFSET = 5;
const RESIZE_THRESHOLD = 100;

const menuEl = document.querySelector("nav.menu");
const menuListEl = document.querySelector(".menu__list");
const submenuEl = document.querySelector(".submenu");
const menuButtonEl = document.querySelector(".menu__button");
const btnMenuToggleEl = document.querySelector("#menu-btn-open");
const btnMenuCloseEl = document.querySelector("#menu-btn-close");

//-------------------------DEBUG------------------------
function debugLog(...args) {
  if (DEBUG) {
    console.log(...args);
  }
}

//-------------------------DEBUG END--------------------

function hasClass(el, name) {
  return el?.classList.contains(name) ?? false;
}

function isSubmenuHidden() {
  return getComputedStyle(submenuEl).display === "none"; // true | false
}

function closeMenu() {
  btnMenuToggleEl.classList.add("ri-menu-line");
  btnMenuToggleEl.classList.remove("ri-close-line");
  menuListEl.classList.remove("menu__list--open");
  btnMenuCloseEl.classList.add("is-hidden");
  document.body.classList.remove("no-scroll");
}

function closeSubmenu(e) {
  // делегирование: клик по ссылке внутри меню закрывает подменю
  const target = e.target.closest("a"); // ("button, a")
  debugLog("Клик по элементу:", target);

  if (!target) return;

  if (!isSubmenuHidden()) {
    submenuEl.classList.add("is-hidden");
    document.body.classList.remove("no-scroll");
  }
}

function toggleMenu() {
  btnMenuToggleEl.classList.toggle("ri-menu-line");
  btnMenuToggleEl.classList.toggle("ri-close-line");
  menuListEl.classList.toggle("menu__list--open");
  btnMenuCloseEl.style.left = `${btnMenuToggleEl.getBoundingClientRect().left}px`;
  if (!hasClass(submenuEl, "is-hidden")) {
    submenuEl.classList.add("is-hidden");
    document.body.classList.remove("no-scroll");
  }
}

function toggleSubmenu() {
  const hidden = isSubmenuHidden();
  submenuEl.classList.toggle("is-hidden", !hidden);
  document.body.classList.toggle("no-scroll", hidden);
}

// события
menuEl?.addEventListener("click", closeSubmenu);
btnMenuCloseEl?.addEventListener("click", closeMenu);
btnMenuToggleEl?.addEventListener("click", toggleMenu);
menuButtonEl?.addEventListener("click", toggleSubmenu);

//-------------------------SCROLL------------------------
/**Базовая проверка */
function isScrolledToBottom(el, threshold = 0) {
  return el.scrollTop + el.clientHeight >= el.scrollHeight - threshold;
}

function isScrolledToTop(el) {
  return el.scrollTop <= 0;
}

/** Отслеживание в реальном времени через событие scroll */
submenuEl.addEventListener(
  "scroll",
  () => {
    debugLog("submen => scroll");
    if (isScrolledToBottom(submenuEl)) {
      debugLog("Дошли до конца вниз");
    }
    if (isScrolledToTop(submenuEl)) {
      debugLog("Дошли до начала");
    }
  },
  { passive: true }, // только читаем scrollY, ничего не блокируем
);

/** Плавнй скролл по якорям*/
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  debugLog("=> href количество элементов на странице");
  anchor.addEventListener("click", (event) => {
    const href = event.currentTarget.getAttribute("href");
    const target = document.querySelector(href);
    debugLog("href: => ", href);
    if (!href || href === "#") return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

/** Отслеживание скролла */
window.addEventListener(
  "scroll",
  () => {
    debugLog("html => scroll");
    const scrollTop = window.scrollY;
    const isMobile = document.documentElement.clientWidth < 768;
    if (isMobile && scrollTop > HIDE_SCROLL_OFFSET) {
      btnMenuCloseEl.classList.remove("is-hidden");
    } else if (isMobile && scrollTop <= SHOW_SCROLL_OFFSET) {
      btnMenuCloseEl.classList.add("is-hidden");
    }
  },
  { passive: true },
);

//-------------------------SCREEN------------------------
/** Отслеживание изменения размера экрана */
let mediaQuery = window.matchMedia("(max-width: 768px)");
let lastWidth = 0;

const resizeObserver = new ResizeObserver((entries, observer) => {
  entries.forEach((entry) => {
    const currentWidth = entry.borderBoxSize[0].inlineSize.toFixed(2); //entry[0]
    if (Math.abs(lastWidth - currentWidth) >= 100) {
      lastWidth = currentWidth;
      btnMenuCloseEl.style.left = `${btnMenuToggleEl.getBoundingClientRect().left}px`;
      closeMenu();
    }
  });
});

/** Устанавливаем наблюдение за элементом */
if (window.matchMedia("(max-width: 992px)").matches) {
  resizeObserver.observe(document.querySelector("body"));
}
