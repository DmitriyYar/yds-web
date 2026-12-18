const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  // loop: true,
  // slidesPerGroup: 2,
  // allowTouchMove: false,
  // initialSlide: 1,
  // centeredSlides: true,
  // autoHeight: true,
  // slidesPerView: "auto",
  slidesPerView: 1,
  spaceBetween: 30,
  speed: 500,
  // slidesPerColumn: 3,
  // cssMode: true,

  // a11y: {
  //   slideRole: 'link',
  // },

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    // clickable: true,
    type: "fraction",
    renderFraction: function (currentClass, totalClass, index, total) {
      return '<span class="' + currentClass + '">0 ' + index + ' </span>' +
        ' из ' +
        '<span class="' + totalClass + '">0 ' + total + ' </span>';
    },
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-my-btn-next',
    prevEl: '.swiper-my-btn-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
  // effect: 'cards'
  breakpoints: {
    576: { slidesPerView: 2, },
    768: { slidesPerView: 3, },
    1024: { slidesPerView: 4, },
  },

  // observer: true,
  // observeParents: true,
  // freeMode: true,
  // watchSlidesVisibility: true,
  // watchSlidesProgress: true,
});