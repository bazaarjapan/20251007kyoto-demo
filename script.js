// ===================================
// LOADING SCREEN
// ===================================

window.addEventListener('load', () => {
    setTimeout(() => {
        const loadingScreen = document.querySelector('.loading-screen');
        loadingScreen.classList.add('hidden');
    }, 2000);
});

// ===================================
// NAVIGATION
// ===================================

const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const navWrapper = document.querySelector('.nav-wrapper');

// Toggle mobile menu
burger.addEventListener('click', () => {
    nav.classList.toggle('active');

    // Animate burger
    burger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        burger.classList.remove('active');
    });
});

// Navigation scroll effect
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navWrapper.classList.add('scrolled');
    } else {
        navWrapper.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===================================
// SCROLL ANIMATIONS
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';

            // Trigger stat animations
            if (entry.target.classList.contains('info-card')) {
                animateCounter(entry.target);
            }

            // Trigger character stat bars
            if (entry.target.classList.contains('character-card')) {
                animateStatBars(entry.target);
            }
        }
    });
}, observerOptions);

// Observe elements
const animatedElements = document.querySelectorAll('.story-lead, .synopsis-card, .info-card, .character-card, .timeline-item, .world-card, .media-item');

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// ===================================
// COUNTER ANIMATION
// ===================================

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const numberElement = element.querySelector('.info-number');
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        numberElement.textContent = Math.floor(current);
    }, 16);
}

// ===================================
// CHARACTER STAT BARS ANIMATION
// ===================================

function animateStatBars(card) {
    const statFills = card.querySelectorAll('.stat-fill');

    setTimeout(() => {
        statFills.forEach(fill => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width + '%';
        });
    }, 200);
}

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const navHeight = document.querySelector('.nav-wrapper').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// PARALLAX EFFECT FOR HERO
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');

    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ===================================
// TIMELINE ANIMATION ON SCROLL
// ===================================

const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 100);
        }
    });
}, {
    threshold: 0.2
});

timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

    if (index % 2 === 0) {
        item.style.transform = 'translateX(-50px)';
    } else {
        item.style.transform = 'translateX(50px)';
    }

    timelineObserver.observe(item);
});

// ===================================
// MODAL FUNCTIONALITY
// ===================================

const modal = document.getElementById('trailer-modal');
const modalVideo = modal.querySelector('video');

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        modalVideo.pause();
        modalVideo.currentTime = 0;
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        modal.style.display = 'none';
        modalVideo.pause();
        modalVideo.currentTime = 0;
    }
});

// ===================================
// HOVER EFFECTS FOR CARDS
// ===================================

const cards = document.querySelectorAll('.synopsis-card, .character-card, .world-card, .timeline-content');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===================================
// VIDEO AUTOPLAY ON SCROLL
// ===================================

const videos = document.querySelectorAll('video');

const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target;

        if (entry.isIntersecting) {
            video.play().catch(err => {
                console.log('Video autoplay prevented:', err);
            });
        } else {
            video.pause();
        }
    });
}, {
    threshold: 0.5
});

videos.forEach(video => {
    if (!video.closest('.modal')) {
        videoObserver.observe(video);
    }
});

// ===================================
// ACTIVE NAVIGATION HIGHLIGHT
// ===================================

const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===================================
// CURSOR TRAIL EFFECT (OPTIONAL)
// ===================================

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Lazy load images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// Reduce animations on low-end devices
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    document.documentElement.style.scrollBehavior = 'auto';

    // Disable animations
    const style = document.createElement('style');
    style.textContent = `
        * {
            animation-duration: 0.01s !important;
            transition-duration: 0.01s !important;
        }
    `;
    document.head.appendChild(style);
}

// ===================================
// CONSOLE EASTER EGG
// ===================================

console.log('%c九条ネギと千年の調べ', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #e94560 0%, #f4a261 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
console.log('%c～京都中学生異変録～', 'font-size: 16px; color: #f4a261;');
console.log('%cこの古都には、まだまだ不思議な秘密が眠っている', 'font-size: 14px; color: #fff;');

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================

// Focus visible for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Skip to main content
const skipLink = document.createElement('a');
skipLink.href = '#story';
skipLink.className = 'skip-link';
skipLink.textContent = 'Skip to main content';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--highlight-color);
    color: white;
    padding: 8px;
    text-decoration: none;
    z-index: 10001;
`;
skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});
skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});
document.body.insertBefore(skipLink, document.body.firstChild);

// ===================================
// INITIALIZE
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Website initialized successfully');

    // Set initial stat bar widths to 0
    const statFills = document.querySelectorAll('.stat-fill');
    statFills.forEach(fill => {
        fill.style.width = '0';
    });

    // Preload critical assets
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.load();
    }
});