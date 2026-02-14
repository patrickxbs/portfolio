const menuIcon = document.getElementById('menu-icon');
const navMenu = document.getElementById('navMenu');
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-menu a');

// Toggle menu
menuIcon.addEventListener('click', () => {
    const isActive = navMenu.classList.toggle('active');
    header.classList.toggle('menu-open', isActive);
    
    // Troca ícone: menu ↔ X
    menuIcon.classList.toggle('bx-menu', !isActive);
    menuIcon.classList.toggle('bx-x', isActive);
    
    // Bloqueia/libera scroll
    document.body.style.overflow = isActive ? 'hidden' : '';
});

// Fechar ao clicar nos links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        header.classList.remove('menu-open');
        menuIcon.classList.remove('bx-x');
        menuIcon.classList.add('bx-menu');
        document.body.style.overflow = '';
    });
});