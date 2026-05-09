/* Genuity Web - Animation & Effects JavaScript */

document.addEventListener('DOMContentLoaded', function() {
    
    /* ============================
       SCROLL ANIMATIONS
       ============================ */
    
    // Intersection Observer for scroll animations
    const scrollObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, scrollObserverOptions);

    // Observe all animated elements
    document.querySelectorAll('.animate-on-scroll, .animate-fade-left, .animate-fade-right, .animate-scale, .feature-item').forEach(el => {
        scrollObserver.observe(el);
    });

    /* ============================
       PARALLAX EFFECT (Subtle)
       ============================ */
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const parallaxElements = document.querySelectorAll('.parallax');
                
                parallaxElements.forEach(el => {
                    const speed = el.dataset.speed || 0.5;
                    el.style.transform = `translateY(${scrolled * speed}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    });

    /* ============================
       ACTIVE NAVIGATION HIGHLIGHT
       ============================ */
    
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Map pages to nav links
    const navMap = {
        'comprehensive_services_genuity_web.html': 'services',
        'advanced_solutions_genuity_web.html': 'solutions',
        'in_depth_case_studies_genuity_web.html': 'case-studies',
        'detailed_about_us_genuity_web.html': 'about',
        'full_service_contact_us_genuity_web.html': 'contact'
    };

    // Add active class to current nav link
    Object.keys(navMap).forEach(page => {
        const navItem = document.querySelector(`a[href="${page}"]`);
        if (page === currentPage && navItem) {
            navItem.classList.add('active');
            navItem.classList.add('text-primary');
            navItem.classList.remove('text-slate-600', 'dark:text-slate-400');
            navItem.style.borderBottomWidth = '2px';
        }
    });

    /* ============================
       MOBILE MENU TOGGLE
       ============================ */
    
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('fixed');
        });
    }

    /* ============================
       FORM VALIDATION
       ============================ */
    
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const requiredInputs = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('border-red-500');
                } else {
                    input.classList.remove('border-red-500');
                }
            });
            
            if (isValid) {
                // Show success message (you can customize this)
                alert('Thank you for your submission! We will contact you soon.');
                form.reset();
            }
        });
    });

/* ============================
        FORM SUBMISSION (AJAX)
        ============================ */
    
    const ajaxForms = document.querySelectorAll('form[data-ajax="true"]');
    ajaxForms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.textContent : 'Sending...';
            
            // Show loading
            if(submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
            }
            
            try {
                const response = await fetch('contact.php', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if(result.success) {
                    alert(result.message);
                    form.reset();
                } else {
                    alert(result.message || 'Something went wrong. Please try again.');
                }
            } catch(error) {
                alert('Error submitting form. Please try again.');
                console.error(error);
            } finally {
                if(submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        });
    });

    /* ============================
        IMAGE LAZY LOADING
        ============================ */
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
                img.classList.remove('opacity-0');
                observer.unobserve(img);
            }
        });
    }, { rootMargin: '50px' });

    document.querySelectorAll('img[data-src]').forEach(img => {
        img.classList.add('opacity-0', 'transition-opacity', 'duration-500');
        imageObserver.observe(img);
    });

    /* ============================
       SMOOTH SCROLL FOR ANCHOR LINKS
       ============================ */
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    /* ============================
       COUNTER ANIMATION (For stats)
       ============================ */
    
    const counterElements = document.querySelectorAll('[data-counter]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.counter);
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        el.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        el.textContent = target;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));

    /* ============================
       HASH CHANGE HANDLER
       ============================ */
    
    // Handle URL hash on page load
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    }
});

/* ============================
   REVEAL ON SCROLL FUNCTION
   ============================ */

function revealOnScroll(elements, offset = 0) {
    const windowHeight = window.innerHeight;
    
    elements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - offset) {
            el.classList.add('revealed');
        }
    });
}

/* ============================
   DEBOUNCE FUNCTION
   ============================ */

function debounce(func, wait = 20) {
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