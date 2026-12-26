// 1. Робота мобільного меню (бургер)
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Закриваємо меню після кліку на посилання
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// 2. Обробка форми заявки
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Щоб сторінка не перезавантажувалась

    const name = document.getElementById('name').value.trim();

    if (name) {
        formMessage.textContent = `Дякуємо, ${name}! Заявку прийнято. Я зв'яжуся з вами найближчим часом.`;
        contactForm.reset(); // Очищуємо поля форми
    }
});
