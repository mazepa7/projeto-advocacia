const track = document.querySelector(".carousel-track");
const cards = document.querySelectorAll(".card");

const prevButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");

let index = 0;


/* ==============================
   DEFINIR QUANTIDADE DE CARDS
============================== */

function getCardsVisible() {

    if (window.innerWidth <= 650) {
        return 1;
    }

    if (window.innerWidth <= 900) {
        return 2;
    }

    return 3;
}


/* ==============================
   MOVER CARROSSEL
============================== */

function updateCarousel() {

    const visible = getCardsVisible();

    const maxIndex = cards.length - visible;

    if (index > maxIndex) {
        index = maxIndex;
    }

    if (index < 0) {
        index = 0;
    }

    const cardWidth = cards[0].offsetWidth;

    const gap = 25;

    track.style.transform =
        `translateX(-${index * (cardWidth + gap)}px)`;
}


/* ==============================
   BOTÃO PRÓXIMO
============================== */

nextButton.addEventListener("click", function () {

    const visible = getCardsVisible();

    if (index < cards.length - visible) {
        index++;
    } else {
        index = 0;
    }

    updateCarousel();

});


/* ==============================
   BOTÃO ANTERIOR
============================== */

prevButton.addEventListener("click", function () {

    const visible = getCardsVisible();

    if (index > 0) {
        index--;
    } else {
        index = cards.length - visible;
    }

    updateCarousel();

});


/* ==============================
   RESPONSIVIDADE
============================== */

window.addEventListener("resize", updateCarousel);

updateCarousel();