// Кнопка "наверх"
const scrollTopBtn = document.querySelector('.scroll__top');
if (scrollTopBtn) {
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.pointerEvents = 'none';
    scrollTopBtn.style.transition = 'opacity 0.5s';

    window.addEventListener('scroll', () => {
        const show = window.scrollY > 400;
        scrollTopBtn.style.opacity = show ? '1' : '0';
        scrollTopBtn.style.pointerEvents = show ? 'auto' : 'none';
    });
}

// Мобильное меню
const burgerBtn = document.querySelector('.header__nav_img');
const mobileMenu = document.querySelector('.header__nav_phone');
const overlay = document.querySelector('.header__overlay');

if (burgerBtn && mobileMenu && overlay) {
    function openMenu() {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    }

    burgerBtn.addEventListener('click', openMenu);
    overlay.addEventListener('click', closeMenu);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });
} else {
    console.warn('Бургер-меню: не найдены элементы', {
        burger: !!burgerBtn,
        menu: !!mobileMenu,
        overlay: !!overlay
    });
}