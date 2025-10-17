const burger = document.querySelector('.burger');
const navLink = document.querySelector('.nav-links');
const Links = document.querySelectorAll('.nav-links a');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');

    navLink.classList.toggle('active');
});

Links.forEach(link => {
    link.addEventListener('click', () => {
        navLink.classList.remove('active');
        burger.classList.remove('active');
    });
});