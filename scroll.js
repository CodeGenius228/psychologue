const carousel = document.getElementById('carousel-wrapper');
const reviews = document.querySelectorAll('.review');
let index = 0;

document.getElementById('next').onclick = function() {
    if (index < reviews.length - 3) { // Проверка, чтобы не выходить за границы
        index++;
        carousel.style.transform = `translateX(-${index * (100 / 3)}%)`;
    }
};

document.getElementById('prev').onclick = function() {
    if (index > 0) { // Проверка, чтобы не выходить за границы
        index--;
        carousel.style.transform = `translateX(-${index * (100 / 3)}%)`;
    }
};