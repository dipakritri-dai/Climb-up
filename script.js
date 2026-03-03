/* ============================================
   CLIMB UP — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ============ NAVBAR SCROLL EFFECT ============
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top visibility
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ============ MOBILE NAV ============
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileNav.classList.toggle('open');
        document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile nav on link click
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileNav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ============ FADE IN ON SCROLL ============
    const faders = document.querySelectorAll('.fade-in');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    faders.forEach(el => fadeObserver.observe(el));

    // ============ HERO PARTICLES ============
    const particlesContainer = document.getElementById('heroParticles');
    const colors = ['#00e0ff', '#7b61ff', '#f093fb', '#4facfe', '#43e97b'];

    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 6 + 3;
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 20}s;
            animation-duration: ${15 + Math.random() * 15}s;
        `;
        particlesContainer.appendChild(particle);
    }

    // ============ ANIMATED STATS COUNTER ============
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const animateStats = () => {
        if (statsAnimated) return;

        const heroRect = document.querySelector('.hero-stats').getBoundingClientRect();
        if (heroRect.top < window.innerHeight * 0.9) {
            statsAnimated = true;
            statNumbers.forEach(num => {
                const target = parseInt(num.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        num.textContent = Math.floor(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        num.textContent = target.toLocaleString();
                    }
                };
                updateCounter();
            });
        }
    };

    window.addEventListener('scroll', animateStats);
    animateStats(); // Run on load in case hero is visible

    // ============ TESTIMONIAL SLIDER ============
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('testimonialDots');
    const slides = track.children;
    let currentSlide = 0;
    const totalSlides = slides.length;

    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = `testimonial-dot${i === 0 ? ' active' : ''}`;
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.children;

    function goToSlide(index) {
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        Array.from(dots).forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    prevBtn.addEventListener('click', () => {
        goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
    });

    nextBtn.addEventListener('click', () => {
        goToSlide((currentSlide + 1) % totalSlides);
    });

    // Auto-slide
    let autoSlide = setInterval(() => {
        goToSlide((currentSlide + 1) % totalSlides);
    }, 5000);

    // Pause on hover
    const sliderEl = document.querySelector('.testimonial-slider');
    sliderEl.addEventListener('mouseenter', () => clearInterval(autoSlide));
    sliderEl.addEventListener('mouseleave', () => {
        autoSlide = setInterval(() => {
            goToSlide((currentSlide + 1) % totalSlides);
        }, 5000);
    });

    // ============ BOOKING MODAL ============
    const modal = document.getElementById('bookingModal');
    const modalClose = document.getElementById('modalClose');

    window.openBooking = function(packageName) {
        document.getElementById('modalPackageName').textContent = packageName;
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Close modal on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // ============ TOAST ============
    function showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }

    // ============ FORM HANDLERS ============
    window.submitContact = function(e) {
        e.preventDefault();
        showToast('✅ Message sent successfully! We\'ll get back to you soon.');
        e.target.reset();
    };

    window.submitBooking = function(e) {
        e.preventDefault();
        closeModal();
        showToast('🎉 Booking request submitted! Check your email for confirmation.');
        e.target.reset();
    };

    window.subscribeNewsletter = function(e) {
        e.preventDefault();
        showToast('📬 Subscribed! Welcome to the Climb Up community.');
        e.target.reset();
    };

    // ============ SMOOTH SCROLL FOR NAV LINKS ============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ============ PARALLAX ON HERO (subtle) ============
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
        }
    });

});
