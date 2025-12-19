
// ===================================
// TESTIMONIALS CAROUSEL
// ===================================
class TestimonialsCarousel {
    constructor() {
        this.track = document.querySelector('.testimonials-track');
        if (!this.track) return;

        this.cards = document.querySelectorAll('.testimonial-card');
        this.prevBtn = document.querySelector('.testimonial-nav.prev');
        this.nextBtn = document.querySelector('.testimonial-nav.next');
        this.dotsContainer = document.querySelector('.testimonial-dots');

        this.currentIndex = 0;
        this.cardWidth = 410; // 380px + 30px gap
        this.autoScrollInterval = null;
        this.autoScrollDelay = 8000; // Slower speed

        this.init();
    }

    init() {
        if (this.cards.length === 0) return;

        // Create dots
        this.createDots();

        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.previous());
        this.nextBtn.addEventListener('click', () => this.next());

        // Update card width on resize
        window.addEventListener('resize', debounce(() => {
            this.updateCardWidth();
        }, 250));

        // Touch swipe support
        this.addSwipeSupport();

        // Start auto-scroll
        this.startAutoScroll();

        // Pause on hover
        const wrapper = document.querySelector('.testimonials-wrapper');
        wrapper.addEventListener('mouseenter', () => this.stopAutoScroll());
        wrapper.addEventListener('mouseleave', () => this.startAutoScroll());

        // Initial update
        this.updateCardWidth();
    }

    createDots() {
        this.cards.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'testimonial-dot';
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => this.goToSlide(index));
            this.dotsContainer.appendChild(dot);
        });
        this.dots = document.querySelectorAll('.testimonial-dot');
    }

    updateCardWidth() {
        const card = this.cards[0];
        const style = window.getComputedStyle(card);
        const width = card.offsetWidth;
        const marginRight = parseInt(style.marginRight) || 30;
        this.cardWidth = width + marginRight;
    }

    goToSlide(index) {
        this.currentIndex = index;
        this.updatePosition();
        this.updateDots();
        this.resetAutoScroll();
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.cards.length;
        this.updatePosition();
        this.updateDots();
        this.resetAutoScroll();
    }

    previous() {
        this.currentIndex = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
        this.updatePosition();
        this.updateDots();
        this.resetAutoScroll();
    }

    updatePosition() {
        const translateX = -this.currentIndex * this.cardWidth;
        this.track.style.transform = `translateX(${translateX}px)`;
    }

    updateDots() {
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }

    startAutoScroll() {
        this.autoScrollInterval = setInterval(() => this.next(), this.autoScrollDelay);
    }

    stopAutoScroll() {
        if (this.autoScrollInterval) {
            clearInterval(this.autoScrollInterval);
            this.autoScrollInterval = null;
        }
    }

    resetAutoScroll() {
        this.stopAutoScroll();
        this.startAutoScroll();
    }

    addSwipeSupport() {
        let startX = 0;
        let endX = 0;

        this.track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        this.track.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const threshold = 50;
            const diff = startX - endX;

            if (Math.abs(diff) > threshold) {
                if (diff > 0) {
                    this.next();
                } else {
                    this.previous();
                }
            }
        });
    }
}

// ===================================
// INSTAGRAM HORIZONTAL SCROLL
// ===================================
class InstagramScroll {
    constructor() {
        this.container = document.querySelector('.instagram-feed-horizontal');
        if (!this.container) return;

        this.prevBtn = document.querySelector('.instagram-scroll-btn.prev');
        this.nextBtn = document.querySelector('.instagram-scroll-btn.next');
        this.scrollAmount = 300;

        this.init();
    }

    init() {
        this.prevBtn.addEventListener('click', () => this.scrollLeft());
        this.nextBtn.addEventListener('click', () => this.scrollRight());

        // Update button visibility based on scroll position
        this.container.addEventListener('scroll', () => this.updateButtonVisibility());
        this.updateButtonVisibility();

        // Force process Instagram embeds if script is already loaded
        if (window.instgrm && window.instgrm.Embeds) {
            window.instgrm.Embeds.process();
        }
    }

    scrollLeft() {
        this.container.scrollBy({
            left: -this.scrollAmount,
            behavior: 'smooth'
        });
    }

    scrollRight() {
        this.container.scrollBy({
            left: this.scrollAmount,
            behavior: 'smooth'
        });
    }

    updateButtonVisibility() {
        const { scrollLeft, scrollWidth, clientWidth } = this.container;

        // Hide/show prev button
        if (scrollLeft <= 0) {
            this.prevBtn.style.opacity = '0.5';
            this.prevBtn.style.pointerEvents = 'none';
        } else {
            this.prevBtn.style.opacity = '1';
            this.prevBtn.style.pointerEvents = 'auto';
        }

        // Hide/show next button
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
            this.nextBtn.style.opacity = '0.5';
            this.nextBtn.style.pointerEvents = 'none';
        } else {
            this.nextBtn.style.opacity = '1';
            this.nextBtn.style.pointerEvents = 'auto';
        }
    }
}

// ===================================
// TESTIMONIALS NAVIGATION
// ===================================
class TestimonialsNav {
    constructor() {
        this.container = document.querySelector('.testimonials-list-horizontal');
        if (!this.container) return;

        this.prevBtn = document.querySelector('.testimonial-nav-btn.prev');
        this.nextBtn = document.querySelector('.testimonial-nav-btn.next');

        if (!this.prevBtn || !this.nextBtn) return;

        this.init();
    }

    getScrollAmount() {
        const item = this.container.querySelector('.testimonial-item-small');
        return item ? item.offsetWidth + 25 : 300; // item width + gap
    }

    init() {
        // Event listeners
        this.prevBtn.addEventListener('click', () => this.scrollLeft());
        this.nextBtn.addEventListener('click', () => this.scrollRight());

        // Update button visibility based on scroll position
        this.container.addEventListener('scroll', () => this.updateButtons());
        this.updateButtons();
    }

    scrollLeft() {
        this.container.scrollBy({
            left: -this.getScrollAmount(),
            behavior: 'smooth'
        });
    }

    scrollRight() {
        this.container.scrollBy({
            left: this.getScrollAmount(),
            behavior: 'smooth'
        });
    }

    updateButtons() {
        const { scrollLeft, scrollWidth, clientWidth } = this.container;

        // Hide/show prev button
        if (scrollLeft <= 5) {
            this.prevBtn.style.opacity = '0.5';
            this.prevBtn.style.pointerEvents = 'none';
        } else {
            this.prevBtn.style.opacity = '1';
            this.prevBtn.style.pointerEvents = 'auto';
        }

        // Hide/show next button
        // Buffer of 20px to account for rounding errors
        if (Math.ceil(scrollLeft + clientWidth) >= scrollWidth - 20) {
            this.nextBtn.style.opacity = '0.5';
            this.nextBtn.style.pointerEvents = 'none';
        } else {
            this.nextBtn.style.opacity = '1';
            this.nextBtn.style.pointerEvents = 'auto';
        }
    }
}

// ===================================
// MOBILE NAVIGATION
// ===================================
class MobileNav {
    constructor() {
        this.toggle = document.querySelector('.mobile-toggle');
        this.menu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.isOpen = false;

        this.init();
    }

    init() {
        this.toggle.addEventListener('click', () => this.toggleMenu());

        // Close menu when clicking on a link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.isOpen) {
                    this.closeMenu();
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.menu.contains(e.target) && !this.toggle.contains(e.target)) {
                this.closeMenu();
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        if (this.isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }

    openMenu() {
        this.menu.classList.add('active');
        this.toggle.classList.add('active');
        this.isOpen = true;
        document.body.style.overflow = 'hidden';
    }

    closeMenu() {
        this.menu.classList.remove('active');
        this.toggle.classList.remove('active');
        this.isOpen = false;
        document.body.style.overflow = '';
    }
}

// ===================================
// SMOOTH SCROLL
// ===================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Don't prevent default for empty hash
            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// ACTIVE NAVIGATION ON SCROLL
// ===================================
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', throttle(updateActiveLink, 100));
    updateActiveLink();
}

// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = document.querySelectorAll(
        '.intro-grid > *, .purpose-card, .benefit-card, .process-step, ' +
        '.comparison-table, .instagram-reel, .enquiry-wrapper > *, .footer-section'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// ===================================
// COUNTER ANIMATION
// ===================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-target]');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ===================================
// FORM HANDLING
// ===================================
function initFormHandling() {
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            // Show success message
            showNotification('Thank you for your enquiry! We will contact you soon.', 'success');

            // Reset form
            form.reset();

            // Log data (in production, this would send to a server)
            console.log('Form submitted:', data);
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

        inputs.forEach(input => {
            input.addEventListener('blur', function () {
                validateField(this);
            });
        });
    }
}

function validateField(field) {
    const value = field.value.trim();

    if (field.hasAttribute('required') && value === '') {
        showFieldError(field, 'This field is required');
        return false;
    }

    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }
    }

    if (field.type === 'tel') {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, 'Please enter a valid phone number');
            return false;
        }
    }

    clearFieldError(field);
    return true;
}

function showFieldError(field, message) {
    clearFieldError(field);

    field.style.borderColor = '#ef4444';

    const error = document.createElement('span');
    error.className = 'field-error';
    error.style.color = '#ef4444';
    error.style.fontSize = '0.875rem';
    error.style.marginTop = '4px';
    error.textContent = message;

    field.parentElement.appendChild(error);
}

function clearFieldError(field) {
    field.style.borderColor = '';

    const error = field.parentElement.querySelector('.field-error');
    if (error) {
        error.remove();
    }
}

function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    // Styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '20px 30px',
        background: type === 'success' ? '#10b981' : '#ef4444',
        color: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.16)',
        zIndex: '10000',
        fontWeight: '600',
        animation: 'slideInRight 0.5s ease',
        maxWidth: '400px'
    });

    // Add CSS animation
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

// ===================================
// VIDEO HOVER TO PLAY (IFRAME EMBED)
// ===================================
function initVideoHoverPlay() {
    const videoCards = document.querySelectorAll('.video-reel-card');

    videoCards.forEach(card => {
        const videoId = card.getAttribute('data-video-id');
        const container = card.querySelector('.video-iframe-container');
        if (!videoId || !container) return;

        // On mouse enter: Load and play iframe
        card.addEventListener('mouseenter', () => {
            // Only create iframe if it doesn't exist
            if (!container.querySelector('iframe')) {
                const iframe = document.createElement('iframe');

                // Set attributes for autoplay
                iframe.setAttribute('allow', 'autoplay; encrypted-media');
                iframe.setAttribute('allowfullscreen', '');
                iframe.setAttribute('frameborder', '0');

                // Append to DOM first
                container.appendChild(iframe);

                // Set source with autoplay parameters
                // For YouTube: autoplay=1, mute=1 (required for autoplay), loop=1
                iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&modestbranding=1&rel=0&showinfo=0&playsinline=1`;

                // Mark as playing
                card.classList.add('playing');
            }
        });

        // On mouse leave: Remove iframe to stop playback
        card.addEventListener('mouseleave', () => {
            const iframe = container.querySelector('iframe');
            if (iframe) {
                iframe.remove();
            }
            card.classList.remove('playing');
        });

        // Touch support for mobile
        card.addEventListener('touchstart', (e) => {
            const iframe = container.querySelector('iframe');

            if (!iframe) {
                // Stop all other videos first
                videoCards.forEach(otherCard => {
                    const otherContainer = otherCard.querySelector('.video-iframe-container');
                    const otherIframe = otherContainer?.querySelector('iframe');
                    if (otherIframe) {
                        otherIframe.remove();
                        otherCard.classList.remove('playing');
                    }
                });

                // Create and play this video
                const newIframe = document.createElement('iframe');
                newIframe.setAttribute('allow', 'autoplay; encrypted-media');
                newIframe.setAttribute('allowfullscreen', '');
                newIframe.setAttribute('frameborder', '0');
                container.appendChild(newIframe);
                newIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&modestbranding=1&rel=0&showinfo=0&playsinline=1`;
                card.classList.add('playing');
            } else {
                // Stop this video
                iframe.remove();
                card.classList.remove('playing');
            }
        }, { passive: true });
    });
}

// ===================================
// HEADER SCROLL EFFECT
// ===================================
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', throttle(() => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
            header.style.padding = '10px 0';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
            header.style.padding = '20px 0';
        }

        lastScroll = currentScroll;
    }, 100));
}

// ===================================
// PARALLAX EFFECT
// ===================================
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        // Parallax for floating elements
        const floatElements = document.querySelectorAll('.float-element');
        floatElements.forEach((el, index) => {
            const speed = 0.3 + (index * 0.1);
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ===================================
// STATS COUNTER ANIMATION
// ===================================
function initCounterAnimation() {
    const stats = document.querySelectorAll('.stat-number');

    if (stats.length === 0) return;

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                if (isNaN(target)) return;

                const duration = 2000; // 2 seconds
                const start = 0;
                const increment = target / (duration / 16); // 60fps

                let current = start;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    stats.forEach(stat => observer.observe(stat));
}

// ===================================
// DATE INPUT MIN DATE
// ===================================
function initDateInput() {
    const dateInput = document.getElementById('preferredDate');
    if (dateInput) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

// ===================================
// LAZY LOADING IMAGES
// ===================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// ===================================
// INITIALIZATION
// ===================================
function init() {

    // Initialize counter animation (Moved to top for priority)
    initCounterAnimation();

    // Initialize Instagram horizontal scroll
    new InstagramScroll();

    // Initialize testimonials navigation
    new TestimonialsNav();

    // Initialize mobile navigation
    new MobileNav();

    // Initialize smooth scroll
    initSmoothScroll();

    // Initialize scroll spy
    initScrollSpy();

    // Initialize scroll reveal animations
    initScrollReveal();

    // Initialize form handling
    initFormHandling();

    // Initialize video hover to play
    initVideoHoverPlay();

    // Initialize header scroll effect
    initHeaderScroll();

    // Initialize parallax effect
    initParallax();

    // Initialize date input
    initDateInput();

    // Initialize lazy loading
    initLazyLoading();

    // Initialize floating menu
    initFloatingMenu();

    console.log('Invisalign Landing Page Initialized 🦷✨');
}

/**
 * Floating Action Menu Toggle
 */
function initFloatingMenu() {
    const wrapper = document.querySelector('.floating-actions-wrapper');
    const toggle = document.querySelector('.fab-toggle');

    if (toggle && wrapper) {
        toggle.addEventListener('click', (e) => {
            wrapper.classList.toggle('active');
            e.stopPropagation();
        });

        // Close menu when clicking anywhere else on the page
        document.addEventListener('click', (e) => {
            if (!wrapper.contains(e.target)) {
                wrapper.classList.remove('active');
            }
        });
    }
}

// ===================================
// DOM READY
// ===================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===================================
// EXPORT FOR MODULE SYSTEMS
// ===================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Carousel,
        MobileNav,
        init
    };
}
