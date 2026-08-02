// Находим кнопку и меню
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');


// Функция переключения (toggle)
function toggleMenu() {
    navMenu.classList.toggle('open');
}

// Добавляем обработчик события на кнопку
menuBtn.addEventListener('click', toggleMenu)