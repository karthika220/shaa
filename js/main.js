/**
 * SHAA CONSULTANCY - MAIN JAVASCRIPT
 * Professional Civil Surveying Website
 * Handles navigation, animations, form validation, and interactive features
 */

(function() {
    'use strict';

    // ===== NAVBAR FUNCTIONALITY =====
    
    /**
     * Initialize sticky navbar
     */
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    /**
     * Initialize mobile hamburger menu
     */
    function initMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        
        if (!hamburger || !navMenu) return;

        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ===== SMOOTH SCROLLING =====
    
    /**
     * Initialize smooth scrolling for anchor links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ===== SCROLL ANIMATIONS =====
    
    /**
     * Initialize scroll animations for elements
     */
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.slide-up, .fade-in');
        
        if (animatedElements.length === 0) return;

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optionally stop observing after animation
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    // ===== TESTIMONIALS SLIDER =====
    
    /**
     * Initialize testimonials slider
     */
    function initTestimonialsSlider() {
        const slider = document.getElementById('testimonialsSlider');
        if (!slider) return;

        const testimonialCards = slider.querySelectorAll('.testimonial-card');
        const prevBtn = document.getElementById('prevTestimonial');
        const nextBtn = document.getElementById('nextTestimonial');
        const dots = document.querySelectorAll('.dot');
        
        if (testimonialCards.length === 0) return;

        let currentSlide = 0;
        const totalSlides = testimonialCards.length;

        /**
         * Show specific slide
         */
        function showSlide(index) {
            // Remove active class from all cards and dots
            testimonialCards.forEach(card => card.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            // Add active class to current slide
            if (testimonialCards[index]) {
                testimonialCards[index].classList.add('active');
            }
            if (dots[index]) {
                dots[index].classList.add('active');
            }
        }

        /**
         * Go to next slide
         */
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }

        /**
         * Go to previous slide
         */
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
        }

        // Event listeners for buttons
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }

        // Event listeners for dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });

        // Auto-play slider (optional - uncomment to enable)
        // setInterval(nextSlide, 5000);
    }

    // ===== CONTACT FORM VALIDATION =====
    
    /**
     * Initialize contact form validation
     */
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) return;

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');
        const formMessage = document.getElementById('formMessage');

        /**
         * Validate email format
         */
        function validateEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        /**
         * Validate phone format (optional field)
         */
        function validatePhone(phone) {
            if (!phone || phone.trim() === '') return true; // Optional field
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
        }

        /**
         * Show error message
         */
        function showError(input, errorElement, message) {
            input.classList.add('error');
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }

        /**
         * Clear error message
         */
        function clearError(input, errorElement) {
            input.classList.remove('error');
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }

        /**
         * Validate form field
         */
        function validateField(input, errorElement) {
            const value = input.value.trim();
            
            // Clear previous errors
            clearError(input, errorElement);

            // Check required fields
            if (input.hasAttribute('required') && value === '') {
                showError(input, errorElement, 'This field is required');
                return false;
            }

            // Validate email
            if (input.type === 'email' && value !== '') {
                if (!validateEmail(value)) {
                    showError(input, errorElement, 'Please enter a valid email address');
                    return false;
                }
            }

            // Validate phone
            if (input.type === 'tel' && value !== '') {
                if (!validatePhone(value)) {
                    showError(input, errorElement, 'Please enter a valid phone number');
                    return false;
                }
            }

            // Validate message length
            if (input.tagName === 'TEXTAREA' && value !== '') {
                if (value.length < 10) {
                    showError(input, errorElement, 'Please provide more details (at least 10 characters)');
                    return false;
                }
            }

            return true;
        }

        // Real-time validation on blur
        if (nameInput) {
            nameInput.addEventListener('blur', function() {
                const errorElement = document.getElementById('nameError');
                validateField(nameInput, errorElement);
            });
        }

        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const errorElement = document.getElementById('emailError');
                validateField(emailInput, errorElement);
            });
        }

        if (phoneInput) {
            phoneInput.addEventListener('blur', function() {
                const errorElement = document.getElementById('phoneError');
                validateField(phoneInput, errorElement);
            });
        }

        if (messageInput) {
            messageInput.addEventListener('blur', function() {
                const errorElement = document.getElementById('messageError');
                validateField(messageInput, errorElement);
            });
        }

        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Clear previous form message
            if (formMessage) {
                formMessage.textContent = '';
                formMessage.classList.remove('success', 'error');
            }

            // Validate all fields
            let isValid = true;
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const phoneError = document.getElementById('phoneError');
            const messageError = document.getElementById('messageError');

            if (nameInput && !validateField(nameInput, nameError)) isValid = false;
            if (emailInput && !validateField(emailInput, emailError)) isValid = false;
            if (phoneInput && phoneInput.value.trim() !== '' && !validateField(phoneInput, phoneError)) isValid = false;
            if (messageInput && !validateField(messageInput, messageError)) isValid = false;

            if (!isValid) {
                if (formMessage) {
                    formMessage.textContent = 'Please correct the errors above';
                    formMessage.classList.add('error');
                }
                return;
            }

            // Simulate form submission (replace with actual form submission logic)
            if (formMessage) {
                formMessage.textContent = 'Thank you! Your message has been sent. We will get back to you soon.';
                formMessage.classList.add('success');
                
                // Reset form after 3 seconds
                setTimeout(function() {
                    contactForm.reset();
                    formMessage.textContent = '';
                    formMessage.classList.remove('success');
                }, 5000);
            }

            // In a real application, you would send the form data to a server here
            // Example:
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(formData)
            // })
            // .then(response => response.json())
            // .then(data => {
            //     // Handle success
            // })
            // .catch(error => {
            //     // Handle error
            // });
        });
    }

    // ===== INITIALIZE ALL FEATURES =====
    
    /**
     * Initialize all features when DOM is ready
     */
    function init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // Initialize all features
        initNavbar();
        initMobileMenu();
        initSmoothScroll();
        initScrollAnimations();
        initTestimonialsSlider();
        initContactForm();

        // Log initialization (remove in production)
        console.log('Shaa Consultancy website initialized');
    }

    // Start initialization
    init();

    // Re-initialize scroll animations if content is loaded dynamically
    window.addEventListener('load', function() {
        initScrollAnimations();
    });

})();
