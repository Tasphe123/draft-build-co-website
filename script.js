// script.js

// Smooth scrolling for anchor links
const smoothScroll = (target) => {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth'
    });
};

// Sticky navigation
const navbar = document.querySelector('nav');
const sticky = navbar.offsetTop;

const handleScroll = () => {
    if (window.pageYOffset > sticky) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
};

window.addEventListener('scroll', handleScroll);

// Form validation
const validateForm = (form) => {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let valid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            valid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });

    return valid;
};

const form = document.querySelector('form');
form.addEventListener('submit', (event) => {
    if (!validateForm(form)) {
        event.preventDefault();
        alert('Please fill out all required fields.');
    }
});

// Interactive features
const toggleMenu = () => {
    const menu = document.querySelector('.menu');
    menu.classList.toggle('active');
};

const menuToggleBtn = document.querySelector('.menu-toggle');
menuToggleBtn.addEventListener('click', toggleMenu);