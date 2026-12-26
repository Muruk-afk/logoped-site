// ============================================================
// НАЛАШТУВАННЯ
// Щоб заявки реально приходили на пошту:
// 1. Зареєструйтесь на https://formspree.io (безкоштовно)
// 2. Створіть форму і вставте її адресу нижче
//    (виглядає так: https://formspree.io/f/abcdwxyz)
// ============================================================
const FORM_ENDPOINT = ''; // <-- вставте адресу сюди
const PHONE_FOR_FALLBACK = '+38 (0XX) XXX-XX-XX'; // номер, який покажемо, якщо форма не працює

// ------------------------------------------------------------
// 1. Мобільне меню (бургер)
// ------------------------------------------------------------
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav');

function closeMenu() {
    if (!nav || !burger) return;
    nav.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    burger.textContent = '☰';
    burger.setAttribute('aria-label', 'Відкрити меню');
}

if (burger && nav) {
    burger.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('active');
        burger.setAttribute('aria-expanded', String(isOpen));
        burger.textContent = isOpen ? '✕' : '☰';
        burger.setAttribute('aria-label', isOpen ? 'Закрити меню' : 'Відкрити меню');
    });

    // Закриття після кліку на пункт меню
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

    // Закриття по клавіші Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    // Закриття при кліку поза меню
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !burger.contains(e.target)) closeMenu();
    });

    // Якщо розтягнули вікно до десктопу — скидаємо стан меню
    window.addEventListener('resize', () => {
        if (window.innerWidth > 820) closeMenu();
    });
}

// ------------------------------------------------------------
// 2. Форма заявки
// ------------------------------------------------------------
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

function showMessage(text, isError = false) {
    formMessage.textContent = text;
    formMessage.style.color = isError ? '#B3261E' : '';
}

// Приймає: +380501234567, 380501234567, 0501234567, 050 123 45 67, (050) 123-45-67
function isValidUaPhone(value) {
    const digits = value.replace(/\D/g, '');
    return /^(380|0)\d{9}$/.test(digits);
}

if (contactForm && formMessage) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !phone) {
            showMessage('Будь ласка, вкажіть ім\'я та номер телефону.', true);
            return;
        }

        if (!isValidUaPhone(phone)) {
            showMessage('Перевірте номер телефону, наприклад: +38 050 123 45 67.', true);
            return;
        }

        // Якщо відправлення ще не налаштоване — чесно кажемо про це,
        // а не вдаємо, що заявку прийнято.
        if (!FORM_ENDPOINT) {
            showMessage(`Форма тимчасово недоступна. Будь ласка, зателефонуйте або напишіть у месенджер: ${PHONE_FOR_FALLBACK}`, true);
            return;
        }

        const originalText = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Надсилаємо...';
        }
        showMessage('');

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ name, phone, message })
            });

            if (!response.ok) throw new Error('Server error: ' + response.status);

            showMessage(`Дякуємо, ${name}! Заявку надіслано. Я зв'яжуся з вами найближчим часом.`);
            contactForm.reset();
        } catch (error) {
            console.error(error);
            showMessage(`Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: ${PHONE_FOR_FALLBACK}`, true);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        }
    });
}
