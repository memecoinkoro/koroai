document.addEventListener('DOMContentLoaded', function() {
    const matrixBackground = document.getElementById('matrixBackground');
    
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            // Button hover effects remain
        });
        
        button.addEventListener('mouseleave', function() {
            // Button leave effects remain
        });
    });
    
    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Enhance the pixelated figure
            const figure = card.querySelector('.pixelated-figure');
            figure.style.opacity = '0.6';
            figure.style.filter = 'brightness(1.5)';
            
            // Add glow to title
            const title = card.querySelector('.service-title');
            title.style.textShadow = '0 0 15px rgba(0, 255, 0, 0.8)';
            title.style.color = '#00ff00';
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset figure appearance
            const figure = card.querySelector('.pixelated-figure');
            figure.style.opacity = '0.3';
            figure.style.filter = 'brightness(1)';
            
            // Reset title
            const title = card.querySelector('.service-title');
            title.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
            title.style.color = '#fff';
        });
    });
    
    // FAQ Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    let lastScrollTop = 0;
    let scrollTimeout;
    
    // Click to open/close FAQ items
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
            
            // Add click ripple effect
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.left = e.clientX + 'px';
            ripple.style.top = e.clientY + 'px';
            ripple.style.width = '0px';
            ripple.style.height = '0px';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(0, 255, 0, 0.3)';
            ripple.style.pointerEvents = 'none';
            ripple.style.zIndex = '1000';
            ripple.style.transition = 'all 0.6s ease-out';
            
            document.body.appendChild(ripple);
            
            setTimeout(() => {
                ripple.style.width = '200px';
                ripple.style.height = '200px';
                ripple.style.marginLeft = '-100px';
                ripple.style.marginTop = '-100px';
                ripple.style.opacity = '0';
            }, 10);
            
            setTimeout(() => {
                if (document.body.contains(ripple)) {
                    document.body.removeChild(ripple);
                }
            }, 600);
        });
    });
    
    // Scroll to close FAQ items
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Clear existing timeout
        clearTimeout(scrollTimeout);
        
        // Set new timeout to close FAQ items after scrolling stops
        scrollTimeout = setTimeout(() => {
            if (Math.abs(scrollTop - lastScrollTop) > 50) {
                faqItems.forEach(item => {
                    item.classList.remove('active');
                });
            }
        }, 150);
        
        lastScrollTop = scrollTop;
    });
    
    // Add hover effects to FAQ items
    faqItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            if (!item.classList.contains('active')) {
                item.style.transform = 'translateY(-2px)';
                item.style.boxShadow = '0 5px 15px rgba(0, 255, 0, 0.2)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (!item.classList.contains('active')) {
                item.style.transform = 'translateY(0)';
                item.style.boxShadow = 'none';
            }
        });
    });
    
    // Features Animations
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        // Add staggered entrance animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
        
        // Animate stats on hover
        const stats = card.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const finalValue = stat.textContent;
            stat.textContent = '0';
            
            card.addEventListener('mouseenter', function() {
                animateNumber(stat, finalValue);
            });
        });
    });
    
    function animateNumber(element, finalValue) {
        const startValue = 0;
        const duration = 1000;
        const startTime = performance.now();
        
        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentValue = Math.floor(startValue + (parseFloat(finalValue) - startValue) * progress);
            element.textContent = currentValue + (finalValue.includes('%') ? '%' : finalValue.includes('x') ? 'x' : finalValue.includes('+') ? '+' : finalValue.includes('<') ? '<1ms' : finalValue.includes('∞') ? '∞' : '');
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        }
        
        requestAnimationFrame(updateNumber);
    }
    
    // Enhanced Testimonials Slider with Auto-Advance
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentTestimonial = 0;
    let testimonialInterval;
    let isPaused = false;
    
    function showTestimonial(index) {
        // Remove active class from all cards and dots
        testimonialCards.forEach(card => {
            card.classList.remove('active');
        });
        
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Add active class to current card and dot
        if (testimonialCards[index]) {
            testimonialCards[index].classList.add('active');
        }
        
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentTestimonial = index;
    }
    
    function nextTestimonial() {
        if (testimonialCards.length === 0) return;
        
        const nextIndex = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(nextIndex);
    }
    
    function prevTestimonial() {
        if (testimonialCards.length === 0) return;
        
        const prevIndex = currentTestimonial === 0 ? testimonialCards.length - 1 : currentTestimonial - 1;
        showTestimonial(prevIndex);
    }
    
    // Auto-advance testimonials
    function startTestimonialSlider() {
        if (testimonialInterval) {
            clearInterval(testimonialInterval);
        }
        
        testimonialInterval = setInterval(() => {
            if (!isPaused) {
                nextTestimonial();
            }
        }, 4000); // Change every 4 seconds
    }
    
    function stopTestimonialSlider() {
        if (testimonialInterval) {
            clearInterval(testimonialInterval);
            testimonialInterval = null;
        }
    }
    
    function pauseTestimonialSlider() {
        isPaused = true;
    }
    
    function resumeTestimonialSlider() {
        isPaused = false;
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showTestimonial(index);
            // Restart the auto-advance timer
            stopTestimonialSlider();
            setTimeout(startTestimonialSlider, 100);
        });
    });
    
    // Initialize testimonials
    if (testimonialCards.length > 0) {
        showTestimonial(0);
        startTestimonialSlider();
        
        // Pause on hover
        const testimonialsSlider = document.querySelector('.testimonials-slider');
        if (testimonialsSlider) {
            testimonialsSlider.addEventListener('mouseenter', pauseTestimonialSlider);
            testimonialsSlider.addEventListener('mouseleave', resumeTestimonialSlider);
        }
        
        // Add keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                prevTestimonial();
                stopTestimonialSlider();
                setTimeout(startTestimonialSlider, 100);
            } else if (e.key === 'ArrowRight') {
                nextTestimonial();
                stopTestimonialSlider();
                setTimeout(startTestimonialSlider, 100);
            }
        });
    }
    
    // Pricing Card Interactions
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add floating animation
            card.style.animation = 'pricingFloat 2s ease-in-out infinite';
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.animation = 'none';
        });
        
        // Add click effect to pricing buttons
        const pricingBtn = card.querySelector('.pricing-btn');
        if (pricingBtn) {
            pricingBtn.addEventListener('click', function(e) {
                // Create ripple effect
                const ripple = document.createElement('div');
                ripple.style.position = 'fixed';
                ripple.style.left = e.clientX + 'px';
                ripple.style.top = e.clientY + 'px';
                ripple.style.width = '0px';
                ripple.style.height = '0px';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(0, 255, 0, 0.3)';
                ripple.style.pointerEvents = 'none';
                ripple.style.zIndex = '1000';
                ripple.style.transition = 'all 0.6s ease-out';
                
                document.body.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.style.width = '200px';
                    ripple.style.height = '200px';
                    ripple.style.marginLeft = '-100px';
                    ripple.style.marginTop = '-100px';
                    ripple.style.opacity = '0';
                }, 10);
                
                setTimeout(() => {
                    if (document.body.contains(ripple)) {
                        document.body.removeChild(ripple);
                    }
                }, 600);
            });
        }
    });
    
    // Contact Form Functionality
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Create success animation
            const submitBtn = contactForm.querySelector('.contact-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'SENDING...';
            submitBtn.style.background = '#00ff00';
            submitBtn.style.color = '#000';
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.textContent = 'MESSAGE SENT!';
                submitBtn.style.boxShadow = '0 0 30px rgba(0, 255, 0, 0.8)';
                
                // Reset form
                contactForm.reset();
                
                // Reset button after delay
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = 'transparent';
                    submitBtn.style.color = '#00ff00';
                    submitBtn.style.boxShadow = 'none';
                }, 2000);
            }, 1500);
        });
    }
    
    // Contact item hover effects
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = item.querySelector('.contact-icon');
            icon.style.transform = 'scale(1.2) rotate(10deg)';
            icon.style.background = 'rgba(0, 255, 0, 0.3)';
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = item.querySelector('.contact-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
            icon.style.background = 'rgba(0, 255, 0, 0.1)';
        });
    });
    
    // Add click effects
    document.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'fixed';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        ripple.style.width = '0px';
        ripple.style.height = '0px';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(0, 255, 0, 0.3)';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '1000';
        ripple.style.transition = 'all 0.6s ease-out';
        
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            ripple.style.width = '200px';
            ripple.style.height = '200px';
            ripple.style.marginLeft = '-100px';
            ripple.style.marginTop = '-100px';
            ripple.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            if (document.body.contains(ripple)) {
                document.body.removeChild(ripple);
            }
        }, 600);
    });
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            const focusedButton = document.querySelector('.btn:focus');
            if (focusedButton) {
                focusedButton.click();
            }
        }
        
        // Close FAQ items with Escape key
        if (e.key === 'Escape') {
            faqItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });
    
    // Add scroll effects for all sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe service cards for scroll animation
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Observe FAQ items for scroll animation
    faqItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
    
    // Observe feature cards for scroll animation
    featureCards.forEach((card, index) => {
        observer.observe(card);
    });
    
    // Observe pricing cards for scroll animation
    pricingCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });
    
    // Updated Matrix Rain Effect with Code Characters
    const codeCharacters = '01{}[]()<>/\\|&^%$#@!~`+-=*?.,;:\'"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let activeColumns = new Set();
    
    function createMatrixRain() {
        // Limit the number of active columns to prevent performance issues
        if (activeColumns.size >= 30) {
            return;
        }
        
        const column = document.createElement('div');
        const columnId = Date.now() + Math.random();
        activeColumns.add(columnId);
        
        column.style.position = 'absolute';
        column.style.top = '-20px';
        column.style.left = Math.random() * window.innerWidth + 'px';
        column.style.color = '#00ff00';
        column.style.fontSize = '14px';
        column.style.fontFamily = 'monospace';
        column.style.opacity = '0.3';
        column.style.zIndex = '1';
        column.style.whiteSpace = 'pre';
        
        let text = '';
        const columnLength = 15 + Math.floor(Math.random() * 10);
        
        for (let j = 0; j < columnLength; j++) {
            const randomChar = codeCharacters[Math.floor(Math.random() * codeCharacters.length)];
            text += randomChar + '\n';
        }
        column.textContent = text;
        
        matrixBackground.appendChild(column);
        
        // Animate column
        let position = -20;
        const speed = 1 + Math.random() * 2;
        
        function animateColumn() {
            position += speed;
            column.style.top = position + 'px';
            
            if (position < window.innerHeight + 20) {
                requestAnimationFrame(animateColumn);
            } else {
                if (matrixBackground.contains(column)) {
                    matrixBackground.removeChild(column);
                }
                activeColumns.delete(columnId);
            }
        }
        
        setTimeout(() => {
            animateColumn();
        }, Math.random() * 2000);
    }
    
    // Start matrix rain effect with better error handling
    let matrixRainInterval;
    
    function startMatrixRain() {
        matrixRainInterval = setInterval(() => {
            try {
                createMatrixRain();
            } catch (error) {
                console.warn('Matrix rain error:', error);
                // Continue the loop even if there's an error
            }
        }, 1000);
    }
    
    function stopMatrixRain() {
        if (matrixRainInterval) {
            clearInterval(matrixRainInterval);
        }
    }
    
    // Start the matrix rain
    startMatrixRain();
    
    // Clean up on page unload
    window.addEventListener('beforeunload', function() {
        stopMatrixRain();
        activeColumns.clear();
    });
    
    // Add smooth scrolling for navigation
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Add CSS animation for pricing float
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pricingFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
        }
    `;
    document.head.appendChild(style);
    
    // CA Address Copy Functionality
    const caAddress = document.getElementById('caAddress');
    const copyBtn = document.getElementById('copyBtn');
    const caOverlay = document.getElementById('caOverlay');
    
    if (caAddress && copyBtn) {
        // Click on address to reveal
        caAddress.addEventListener('click', function() {
            caAddress.classList.add('revealed');
        });
        
        // Copy button functionality
        copyBtn.addEventListener('click', function() {
            const address = caAddress.textContent;
            
            // Reveal the address when copying
            caAddress.classList.add('revealed');
            
            // Copy to clipboard
            navigator.clipboard.writeText(address).then(function() {
                // Visual feedback
                copyBtn.textContent = 'COPIED!';
                copyBtn.classList.add('copied');
                
                // Reset after 2 seconds
                setTimeout(() => {
                    copyBtn.textContent = 'COPY';
                    copyBtn.classList.remove('copied');
                }, 2000);
                
                // Create success ripple effect
                const ripple = document.createElement('div');
                ripple.style.position = 'fixed';
                ripple.style.left = copyBtn.getBoundingClientRect().left + copyBtn.offsetWidth / 2 + 'px';
                ripple.style.top = copyBtn.getBoundingClientRect().top + copyBtn.offsetHeight / 2 + 'px';
                ripple.style.width = '0px';
                ripple.style.height = '0px';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(0, 255, 0, 0.5)';
                ripple.style.pointerEvents = 'none';
                ripple.style.zIndex = '1000';
                ripple.style.transition = 'all 0.6s ease-out';
                
                document.body.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.style.width = '100px';
                    ripple.style.height = '100px';
                    ripple.style.marginLeft = '-50px';
                    ripple.style.marginTop = '-50px';
                    ripple.style.opacity = '0';
                }, 10);
                
                setTimeout(() => {
                    if (document.body.contains(ripple)) {
                        document.body.removeChild(ripple);
                    }
                }, 600);
            }).catch(function(err) {
                console.error('Failed to copy: ', err);
                copyBtn.textContent = 'ERROR';
                setTimeout(() => {
                    copyBtn.textContent = 'COPY';
                }, 2000);
            });
        });
        
        // Double click to hide address again
        caAddress.addEventListener('dblclick', function() {
            caAddress.classList.remove('revealed');
        });
    }
});
