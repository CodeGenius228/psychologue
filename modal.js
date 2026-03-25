const registerButtons = document.querySelectorAll('.register-button');
const showImageButton = document.getElementById('show-image-button');
const showAchievementsButton = document.getElementById('show-achievements-button');

const registerModal = document.getElementById('register-modal');
const imageModal = document.getElementById('image-modal');
const achievementsModal = document.getElementById('achievements-modal');

const closeButtons = document.querySelectorAll('.close-modal');
const form = document.getElementById('registration-form');

// Открытие модального окна для регистрации
registerButtons.forEach(button => {
    button.onclick = function() {
        registerModal.style.display = 'flex';
    };
});

// Открытие модального окна для изображения
showImageButton.onclick = function() {
    imageModal.style.display = 'flex';
};

// Открытие модального окна для достижений
showAchievementsButton.onclick = function() {
    achievementsModal.style.display = 'flex';
};

// Закрытие модальных окон
closeButtons.forEach(button => {
    button.onclick = function() {
        registerModal.style.display = 'none';
        imageModal.style.display = 'none';
        achievementsModal.style.display = 'none';
    };
});

// Закрытие модальных окон при клике вне их
window.onclick = function(event) {
    if (event.target === registerModal) {
        registerModal.style.display = 'none';
    } else if (event.target === imageModal) {
        imageModal.style.display = 'none';
    } else if (event.target === achievementsModal) {
        achievementsModal.style.display = 'none';
    }
};

// Отправка формы
form.onsubmit = function(event) {
    event.preventDefault(); // Предотвратить перезагрузку страницы
    alert('Форма успешно отправлена!'); // Здесь можете добавить свою логику обработки
    registerModal.style.display = 'none'; // Закрыть модальное окно
};