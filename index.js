// Находим кнопку и меню
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');


// Функция переключения (toggle)
function toggleMenu() {
    navMenu.classList.toggle('open');
}

// Добавляем обработчик события на кнопку
menuBtn.addEventListener('click', toggleMenu);


const form = document.getElementById('contact-form');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // отменяем перезагрузку страницы

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }

    alert ('Thank you! Your message has been sent.');
    form.reset(); // очищаем форму после отправки
});
