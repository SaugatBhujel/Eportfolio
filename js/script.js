/**
 * Main JavaScript file for the Full Stack Development Portfolio
 * CET138 Assignment 1 - Optimized for Performance
 */

// Optimized Portfolio JavaScript - Performance Focused
document.addEventListener('DOMContentLoaded', function() {
    // Simplified scroll animations - only for desktop
    if (window.innerWidth > 768) {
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

        // Apply minimal animations to sections
        document.querySelectorAll('.section-container').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            observer.observe(section);
        });
    }

    // Professional navbar scroll effect - optimized
    const navbar = document.querySelector('.professional-nav');
    const navLinks = document.querySelectorAll('.nav-link-modern');
    let lastScrollTop = 0;
    let ticking = false;
    
    function updateNavbar() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
            
            // Update active nav link based on scroll position
            const sections = document.querySelectorAll('.section-container');
            const scrollPos = window.scrollY + 150;
            
            sections.forEach((section, index) => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;
                
                if (scrollPos >= top && scrollPos <= bottom) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    if (navLinks[index]) {
                        navLinks[index].classList.add('active');
                    }
                }
            });
        } else {
            navbar.classList.remove('scrolled');
            navLinks.forEach(link => link.classList.remove('active'));
        }
        
        // Smooth hide/show on scroll - optimized
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
        ticking = false;
    }
    
    // Throttled scroll event for better performance
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick, { passive: true });

    // Smooth scrolling for anchor links - optimized
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Optimized counter animation
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    });

    counters.forEach(counter => counterObserver.observe(counter));

    // Optimized form validation
    const forms = document.querySelectorAll('form[data-validate]');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('is-invalid')) {
                    validateField(this);
                }
            });
        });
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
            
            if (isValid) {
                // Form is valid, proceed with submission
                console.log('Form is valid, submitting...');
            }
        });
    });

    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Basic validation rules
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else if (field.type === 'email' && value && !isValidEmail(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        } else if (field.hasAttribute('minlength') && value.length < field.getAttribute('minlength')) {
            isValid = false;
            errorMessage = `Minimum length is ${field.getAttribute('minlength')} characters`;
        }
        
        // Update field state
        if (isValid) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
            const errorElement = field.parentNode.querySelector('.invalid-feedback');
            if (errorElement) errorElement.textContent = '';
        } else {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
            const errorElement = field.parentNode.querySelector('.invalid-feedback');
            if (errorElement) errorElement.textContent = errorMessage;
        }
        
        return isValid;
    }

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Optimized mobile menu toggle
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', function() {
                if (navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                }
            });
        });
    }

    // Performance optimization: Debounced resize handler
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // Handle resize events here if needed
            console.log('Window resized');
        }, 250);
    }, { passive: true });

    // Lazy loading for images (if any)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
});

/**
 * Initialize Bootstrap card action buttons
 */
function initBootstrapCardActions() {
    // Get progress bars
    const progressBar1 = document.querySelector('.bootstrap-demo .progress-bar.bg-success');
    const progressBar2 = document.querySelector('.bootstrap-demo .progress-bar.bg-info');
    
    // Primary action button
    const primaryBtn = document.querySelector('.bootstrap-demo .btn-primary');
    if (primaryBtn) {
        primaryBtn.addEventListener('click', () => {
            // Add loading state
            const originalText = primaryBtn.innerHTML;
            primaryBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            primaryBtn.disabled = true;
            
            // Simulate action and update progress bar 1
            let progress = 75;
            const interval = setInterval(() => {
                progress += 5;
                if (progress >= 100) {
                    progress = 100; // Ensure it reaches exactly 100%
                    progressBar1.style.width = progress + '%';
                    progressBar1.textContent = progress + '%';
                    progressBar1.setAttribute('aria-valuenow', progress);
                    clearInterval(interval);
                } else {
                    progressBar1.style.width = progress + '%';
                    progressBar1.textContent = progress + '%';
                    progressBar1.setAttribute('aria-valuenow', progress);
                }
            }, 100);
            
            setTimeout(() => {
                showNotification('Primary action completed successfully!', 'success');
                primaryBtn.innerHTML = originalText;
                primaryBtn.disabled = false;
                
                // Add success animation
                primaryBtn.classList.add('btn-success');
                primaryBtn.classList.remove('btn-primary');
                
                setTimeout(() => {
                    primaryBtn.classList.remove('btn-success');
                    primaryBtn.classList.add('btn-primary');
                }, 2000);
            }, 1500);
        });
    }
    
    // Secondary action button
    const secondaryBtn = document.querySelector('.bootstrap-demo .btn-outline-secondary');
    if (secondaryBtn) {
        secondaryBtn.addEventListener('click', () => {
            // Add loading state
            const originalText = secondaryBtn.innerHTML;
            secondaryBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            secondaryBtn.disabled = true;
            
            // Simulate action and update progress bar 2
            let progress = 45;
            const interval = setInterval(() => {
                progress += 3;
                if (progress >= 100) {
                    progress = 100; // Ensure it reaches exactly 100%
                    progressBar2.style.width = progress + '%';
                    progressBar2.textContent = progress + '%';
                    progressBar2.setAttribute('aria-valuenow', progress);
                    clearInterval(interval);
                } else {
                    progressBar2.style.width = progress + '%';
                    progressBar2.textContent = progress + '%';
                    progressBar2.setAttribute('aria-valuenow', progress);
                }
            }, 80);
            
            setTimeout(() => {
                showNotification('Secondary action completed!', 'info');
                secondaryBtn.innerHTML = originalText;
                secondaryBtn.disabled = false;
                
                // Add info animation
                secondaryBtn.classList.add('btn-info');
                secondaryBtn.classList.remove('btn-outline-secondary');
                
                setTimeout(() => {
                    secondaryBtn.classList.remove('btn-info');
                    secondaryBtn.classList.add('btn-outline-secondary');
                }, 2000);
            }, 1000);
        });
    }
    
    // Add reset functionality - reset progress bars when page loads
    const resetProgressBars = () => {
        if (progressBar1) {
            progressBar1.style.width = '75%';
            progressBar1.textContent = '75%';
            progressBar1.setAttribute('aria-valuenow', '75');
        }
        if (progressBar2) {
            progressBar2.style.width = '45%';
            progressBar2.textContent = '45%';
            progressBar2.setAttribute('aria-valuenow', '45');
        }
    };
    
    // Reset progress bars initially
    resetProgressBars();
}

/**
 * Initialize smooth scrolling for navigation links
 */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent default anchor behavior
            e.preventDefault();
            
            // Get the target section id from the href
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Smooth scroll to the target section
                window.scrollTo({
                    top: targetSection.offsetTop - 60, // Adjust for fixed navbar
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                }
            }
        });
    });
}

/**
 * Initialize the counter in the JavaScript demo section with optimized animations
 */
function initCounter() {
    const counter = document.getElementById('counter');
    const incrementBtn = document.getElementById('increment');
    const decrementBtn = document.getElementById('decrement');
    const resetBtn = document.getElementById('reset');
    
    if (counter && incrementBtn && decrementBtn && resetBtn) {
        let count = 0;
        
        // Optimized counter update function
        const updateCounter = (action) => {
            counter.textContent = count;
            
            // Remove any existing animation classes
            counter.classList.remove('text-success', 'text-danger', 'text-warning');
            
            // Add appropriate color class based on action
            if (action === 'increment') {
                counter.classList.add('text-success');
            } else if (action === 'decrement') {
                counter.classList.add('text-danger');
            } else if (action === 'reset') {
                counter.classList.add('text-warning');
            }
            
            // Simple animation
            counter.style.transform = 'scale(1.1)';
            counter.style.textShadow = '0 0 10px currentColor';
            
            setTimeout(() => {
                counter.style.transform = 'scale(1)';
                counter.style.textShadow = '2px 2px 4px rgba(0, 0, 0, 0.1)';
            }, 200);
        };
        
        incrementBtn.addEventListener('click', () => {
            count++;
            updateCounter('increment');
        });
        
        decrementBtn.addEventListener('click', () => {
            count--;
            updateCounter('decrement');
        });
        
        resetBtn.addEventListener('click', () => {
            count = 0;
            updateCounter('reset');
        });
    }
}

/**
 * Initialize scroll-based animations with optimized performance
 */
function initAnimations() {
    // Get all sections
    const sections = document.querySelectorAll('.section-container');
    
    // Create an Intersection Observer with optimized options
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation class when section comes into view
                entry.target.classList.add('animate__animated', 'animate__fadeIn');
                
                // Simplified staggered animation
                const children = entry.target.querySelectorAll('.content-card, .tech-item, .stack-layer');
                children.forEach((child, index) => {
                    if (index < 3) { // Limit to first 3 elements for performance
                        child.style.animationDelay = `${index * 0.1}s`;
                        child.classList.add('animate__animated', 'animate__fadeInUp');
                    }
                });
                
                // Stop observing after animation is applied
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe each section
    sections.forEach(section => {
        observer.observe(section);
    });
}

/**
 * Initialize active navigation highlighting with throttling
 */
function initActiveNavigation() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    // Function to update active navigation
    const updateActiveNav = () => {
        const scrollPosition = window.scrollY;
        
        // Find which section is currently in view
        document.querySelectorAll('.section-container').forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                const currentId = section.getAttribute('id');
                
                // Remove active class from all links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to corresponding link
                const activeLink = document.querySelector(`.navbar-nav .nav-link[href="#${currentId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    };
    
    // Throttled scroll handler for better performance
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateActiveNav();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Initial update
    updateActiveNav();
}

/**
 * Initialize scroll progress indicator with optimized performance
 */
function initScrollProgress() {
    // Create progress bar if it doesn't exist
    if (!document.querySelector('.scroll-progress')) {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
            z-index: 9999;
            transition: width 0.1s ease;
            box-shadow: 0 1px 5px rgba(0, 0, 0, 0.2);
        `;
        document.body.appendChild(progressBar);
    }
    
    // Throttled scroll handler
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollTop = window.scrollY;
                const docHeight = document.body.scrollHeight - window.innerHeight;
                const scrollPercent = (scrollTop / docHeight) * 100;
                
                const progressBar = document.querySelector('.scroll-progress');
                if (progressBar) {
                    progressBar.style.width = scrollPercent + '%';
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * Initialize interactive card effects with optimized performance
 */
function initInteractiveCards() {
    const cards = document.querySelectorAll('.content-card, .tech-item, .stack-layer');
    
    cards.forEach(card => {
        // Simplified hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
        
        // Removed 3D tilt effect for better performance
    });
}

/**
 * Initialize glow effects for interactive elements
 */
function initGlowEffects() {
    const glowElements = document.querySelectorAll('.btn, .badge, .social-icon');
    
    glowElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.boxShadow = '0 0 15px rgba(102, 126, 234, 0.4)';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.boxShadow = '';
        });
    });
}

/**
 * Utility function to add loading states to buttons
 */
function addLoadingState(button, text = 'Loading...') {
    const originalText = button.innerHTML;
    button.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${text}`;
    button.disabled = true;
    button.style.opacity = '0.7';
    
    return () => {
        button.innerHTML = originalText;
        button.disabled = false;
        button.style.opacity = '1';
    };
}

/**
 * Optimized notification system
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = `
        top: 80px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

/**
 * Enhanced error handling for async operations
 */
function handleAsyncError(error, context = 'Operation') {
    console.error(`${context} failed:`, error);
    showNotification(`Error: ${context} failed. Please try again.`, 'danger');
}

// Export functions for potential use in other scripts
window.PortfolioUtils = {
    showNotification,
    addLoadingState,
    handleAsyncError
};