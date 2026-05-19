// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.about-card, .reason-item, .moment-card, .wish-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Create floating hearts background
function createHearts() {
    const hero = document.querySelector('.hero');
    const heartsCount = 20;
    
    for (let i = 0; i < heartsCount; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.cssText = `
            position: absolute;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            font-size: ${Math.random() * 20 + 10}px;
            opacity: ${Math.random() * 0.5 + 0.3};
            animation: float ${Math.random() * 3 + 3}s ease-in-out infinite;
            pointer-events: none;
            z-index: 1;
        `;
        heart.style.animationDelay = `${Math.random() * 2}s`;
        hero.appendChild(heart);
    }
}

createHearts();

// Add click effect for hearts
document.addEventListener('click', function(e) {
    if (e.target.closest('.heart-animation') || Math.random() > 0.8) {
        createFloatingHeart(e.clientX, e.clientY);
    }
});

function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 30px;
        pointer-events: none;
        z-index: 9999;
        animation: floatUp 1.5s ease-out forwards;
    `;
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 1500);
}

// Add floating animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
        }
    }
`;
document.head.appendChild(style);

// Parallax effect on scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPosition = `0 ${scrolled * 0.5}px`;
    }
});

// Add counter animation for reasons
const reasonNumbers = document.querySelectorAll('.reason-number');
reasonNumbers.forEach(number => {
    const finalNumber = number.textContent;
    let currentNumber = 0;
    
    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && currentNumber === 0) {
            const increment = parseInt(finalNumber) / 30;
            const interval = setInterval(() => {
                currentNumber += increment;
                if (currentNumber >= parseInt(finalNumber)) {
                    number.textContent = finalNumber;
                    clearInterval(interval);
                } else {
                    number.textContent = Math.ceil(currentNumber).toString().padStart(2, '0');
                }
            }, 50);
            observer.unobserve(number);
        }
    }, { threshold: 0.5 });
    
    observer.observe(number);
});

// Mobile responsive menu
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

console.log('✨ Made with love for Mithila ✨');
console.log('💕 Every word on this page is true 💕');
