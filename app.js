// Smooth scroll for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only prevent default for internal anchor links (starting with #)
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for navbar height
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
            // For external links (like projects.html), let the default behavior happen
        });
    });

    // Make sure service cards are visible initially
    const serviceCards = document.querySelectorAll('.service-card');
    const aboutText = document.querySelector('.about-text');
    const aboutStats = document.querySelector('.about-stats');
    const contactInfo = document.querySelector('.contact-info');
    const contactForm = document.querySelector('.contact-form');

    // Show service cards immediately, then add scroll animations
    serviceCards.forEach((card, index) => {
        // Make cards visible immediately
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // Show about section elements immediately
    if (aboutText) {
        setTimeout(() => {
            aboutText.style.opacity = '1';
            aboutText.style.transform = 'translateX(0)';
        }, 300);
    }
    
    if (aboutStats) {
        setTimeout(() => {
            aboutStats.style.opacity = '1';
            aboutStats.style.transform = 'translateX(0)';
        }, 500);
    }

    // Show contact section elements immediately
    if (contactInfo) {
        setTimeout(() => {
            contactInfo.style.opacity = '1';
            contactInfo.style.transform = 'translateY(0)';
        }, 300);
    }

    if (contactForm) {
        setTimeout(() => {
            contactForm.style.opacity = '1';
            contactForm.style.transform = 'translateY(0)';
        }, 500);
    }

    // Intersection Observer for enhanced scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Enhanced navbar behavior on scroll
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.webkitBackdropFilter = 'blur(15px)';
            navbar.style.backdropFilter = 'blur(15px)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.webkitBackdropFilter = 'blur(10px)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = 'none';
        }

        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Service card hover effects
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            this.style.borderColor = 'rgba(236, 72, 153, 0.3)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            this.style.boxShadow = 'none';
        });
    });

    // Form handling
    const contactFormElement = document.querySelector('.form');
    if (contactFormElement) {
        contactFormElement.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get all form inputs
            const inputs = this.querySelectorAll('.form-control');
            let isValid = true;
            
            // Simple validation
            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff4444';
                    input.style.boxShadow = '0 0 0 3px rgba(255, 68, 68, 0.2)';
                } else {
                    input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    input.style.boxShadow = 'none';
                }
            });
            
            if (isValid) {
                // Show success message
                showFormMessage('Thank you for your message! We\'ll get back to you soon.', 'success');
                this.reset();
            } else {
                showFormMessage('Please fill in all required fields.', 'error');
            }
        });
    }

    // Form message display
    function showFormMessage(message, type) {
        // Remove any existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageEl = document.createElement('div');
        messageEl.className = `form-message form-message--${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            margin-top: 1rem;
            padding: 1rem;
            border-radius: 8px;
            font-weight: 500;
            text-align: center;
            animation: slideIn 0.3s ease;
            background: ${type === 'success' ? 'rgba(33, 128, 141, 0.2)' : 'rgba(255, 68, 68, 0.2)'};
            color: ${type === 'success' ? '#32b8cb' : '#ff4444'};
            border: 1px solid ${type === 'success' ? 'rgba(33, 128, 141, 0.3)' : 'rgba(255, 68, 68, 0.3)'};
        `;
        
        if (contactFormElement) {
            contactFormElement.appendChild(messageEl);
            
            // Remove message after 5 seconds
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.style.animation = 'slideOut 0.3s ease';
                    setTimeout(() => messageEl.remove(), 300);
                }
            }, 5000);
        }
    }

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    const heroGrain = document.querySelector('.hero-grain');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (heroGrain && scrolled < hero.offsetHeight) {
            heroGrain.style.transform = `translate3d(0, ${rate}px, 0)`;
        }
    });

    // Button click effects with ripple
    const buttons = document.querySelectorAll('.btn, .btn-hero, .btn-primary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Scroll indicator hide on scroll
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const opacity = Math.max(1 - scrollTop / 300, 0);
            scrollIndicator.style.opacity = opacity;
        });
    }

    // Statistics counter animation
    const stats = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalNumber = target.textContent;
                let currentNumber = 0;
                const increment = finalNumber.includes('%') ? 5 : 
                                finalNumber.includes('+') ? 2 : 1;
                const duration = 2000;
                const steps = duration / 50;
                const stepValue = parseInt(finalNumber) / steps;

                target.textContent = '0';
                
                const counter = setInterval(() => {
                    currentNumber += stepValue;
                    if (currentNumber >= parseInt(finalNumber)) {
                        target.textContent = finalNumber;
                        clearInterval(counter);
                    } else {
                        target.textContent = Math.floor(currentNumber) + 
                                           (finalNumber.includes('+') ? '+' : '') +
                                           (finalNumber.includes('%') ? '%' : '');
                    }
                }, 50);
                
                statsObserver.unobserve(target);
            }
        });
    }, { threshold: 0.7 });

    stats.forEach(stat => statsObserver.observe(stat));

    // Enhanced scroll animations for better UX
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const sections = document.querySelectorAll('.services, .about, .contact');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - window.innerHeight + 100;
            if (scrolled > sectionTop) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    });
});

// Add CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateY(0); opacity: 1; }
        to { transform: translateY(-20px); opacity: 0; }
    }
    
    @keyframes ripple {
        to { transform: scale(4); opacity: 0; }
    }
    
    .nav-link.active {
        color: #ec4899;
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;

document.head.appendChild(style);