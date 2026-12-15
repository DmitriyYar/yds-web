"use strict";

const menuListEl = document.querySelector(".menu__list");
const btnMenuToggle = document.querySelector("#menu-btn-open");
const btnMenuClose = document.querySelector("#menu-btn-close");

btnMenuToggle.addEventListener("click", () => {
  btnMenuToggle.classList.toggle("ri-menu-line");
  btnMenuToggle.classList.toggle("ri-close-line");
  menuListEl.classList.toggle("menu_open");
  btnMenuClose.style.left = btnMenuToggle.getBoundingClientRect().left + "px";
  document.querySelector("body").classList.remove("body-overflow");
});

btnMenuClose.addEventListener("click", () => {
  closeMenu();
});

function closeMenu() {
  btnMenuToggle.classList.add("ri-menu-line");
  btnMenuToggle.classList.remove("ri-close-line");
  menuListEl.classList.remove("menu_open");
  btnMenuClose.classList.add("hide");
  btnMenuClose.classList.remove("show");
  document.querySelector("body").classList.remove("body-overflow");
}

/** Плавнй скролл */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (event) {
    event.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

/** Отслеживание скролла */
function windowScroll() {
  window.addEventListener("scroll", function (event) {
    let scrollTop = window.scrollY;
    if (scrollTop > 70 && document.documentElement.clientWidth < 768) {
      btnMenuClose.classList.add("show");
      btnMenuClose.classList.remove("hide");
    } else if (scrollTop <= 5 && document.documentElement.clientWidth < 768) {
      btnMenuClose.classList.remove("show");
      btnMenuClose.classList.add("hide");
    }
  });
}

windowScroll();

/** Отслеживание изменения размера экрана */
let mediaQuery = window.matchMedia("(max-width: 768px)");
let lastWidth = 0;

const resizeObserver = new ResizeObserver((entries, observer) => {
  entries.forEach((entry) => {
    const currentWidth = entry.borderBoxSize[0].inlineSize.toFixed(2);
    if (Math.abs(lastWidth - currentWidth) >= 100) {
      lastWidth = currentWidth;
      btnMenuClose.style.left = btnMenuToggle.getBoundingClientRect().left + "px";
      closeMenu();
    }
  });
});

// устанавливаем наблюдение за элементом
if (window.matchMedia("(max-width: 992px)").matches) {
  resizeObserver.observe(document.querySelector("body"));
}
