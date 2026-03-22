// Background Interactive Effects - Enhanced
document.addEventListener('mousemove', (e) => {
    const particles = document.querySelectorAll('.particle');
    const shapes = document.querySelectorAll('.shape');
    
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    particles.forEach((particle, index) => {
        const speed = (index + 1) * 0.03;
        particle.style.transform = `translate(${mouseX * speed * 150}px, ${mouseY * speed * 150}px)`;
    });
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.02;
        shape.style.transform = `translate(${mouseX * speed * 80}px, ${mouseY * speed * 80}px) scale(1.05)`;
    });
});

// Parallax effect on scroll - Enhanced
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const shapes = document.querySelectorAll('.shape');
    const particles = document.querySelectorAll('.particle');
    
    shapes.forEach((shape, index) => {
        shape.style.transform = `translateY(${scrollY * 0.4 * (index + 1)}px) scale(1.1)`;
    });
    
    particles.forEach((particle, index) => {
        if (index % 3 === 0) {
            particle.style.transform = `translateY(${scrollY * 0.25}px)`;
        }
    });
});

// About Section Interactive Effects
const aboutCard = document.querySelector('.about-card');
const imageWrapper = document.querySelector('.image-wrapper');

if (aboutCard) {
    aboutCard.addEventListener('mousemove', (e) => {
        const rect = aboutCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;
        
        aboutCard.style.background = `
            radial-gradient(
                circle at ${xPercent}% ${yPercent}%,
                rgba(0, 198, 255, 0.15),
                rgba(255, 255, 255, 0.05)
            )
        `;
    });
    
    aboutCard.addEventListener('mouseleave', () => {
        aboutCard.style.background = 'rgba(255, 255, 255, 0.05)';
    });
}

if (imageWrapper) {
    imageWrapper.addEventListener('mousemove', (e) => {
        const rect = imageWrapper.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / 10;
        const y = (e.clientY - rect.top - rect.height / 2) / 10;
        
        imageWrapper.querySelector('img').style.transform = `scale(1.05) rotateZ(2deg) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    
    imageWrapper.addEventListener('mouseleave', () => {
        imageWrapper.querySelector('img').style.transform = 'scale(1.05) rotateZ(2deg)';
    });
}

// Hero Interactive Effects
const glass = document.querySelector('.glass');
const hero = document.querySelector('.hero');

if (glass && hero) {
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const angleX = (y - centerY) / 10;
        const angleY = (centerX - x) / 10;
        
        glass.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg)`;
    });
    
    hero.addEventListener('mouseleave', () => {
        glass.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
}

// Scroll Reveal
const hiddenElements = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');

            // Skills Circle Animation
            if(entry.target.classList.contains('skill-card')){
                const percent = entry.target.querySelector('.circle').getAttribute('data-percent');
                const progressCircle = entry.target.querySelector('.progress');
                const circumference = 314;
                const offset = circumference - (percent / 100) * circumference;
                
                // Animate stroke-dashoffset
                progressCircle.style.strokeDashoffset = offset;
                
                // Counter animation for percentage
                const numberElement = entry.target.querySelector('.number');
                animateCounter(numberElement, 0, parseInt(percent), 2000);
            }
        }
    });
}, { threshold: 0.2 });

hiddenElements.forEach(el => observer.observe(el));

// Counter Animation Function
function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current) + '%';
    }, 16);
}

// Smooth Scroll for Navbar links
const navLinks = document.querySelectorAll('.navbar a');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if(target){
            window.scrollTo({
                top: target.offsetTop - 70, // لتجنب Navbar
                behavior: 'smooth'
            });
        }
    });
});
