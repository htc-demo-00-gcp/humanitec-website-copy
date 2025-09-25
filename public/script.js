// Initialize page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeAnimations();
    initializeMarquee();
});

// Navigation functionality
function initializeNavigation() {
    const header = document.querySelector('.header');
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle (for future mobile implementation)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
    
    // Smooth scroll for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll effects and animations
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special handling for metrics
                if (entry.target.classList.contains('metric-value')) {
                    animateMetricValue(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animateElements = document.querySelectorAll('.feature-card, .metric-card, .testimonial-content');
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize various animations
function initializeAnimations() {
    // Add CSS for scroll animations
    const style = document.createElement('style');
    style.textContent = `
        .feature-card,
        .metric-card,
        .testimonial-content {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease-out;
        }
        
        .feature-card.animate-in,
        .metric-card.animate-in,
        .testimonial-content.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .header.scrolled {
            background: rgba(10, 11, 20, 0.98);
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
        }
        
        .feature-card:nth-child(2) {
            transition-delay: 0.1s;
        }
        
        .feature-card:nth-child(3) {
            transition-delay: 0.2s;
        }
        
        .metric-card:nth-child(2) {
            transition-delay: 0.15s;
        }
        
        .metric-card:nth-child(3) {
            transition-delay: 0.3s;
        }
    `;
    document.head.appendChild(style);
}

// Animate metric values
function animateMetricValue(element) {
    const targetValue = parseInt(element.textContent);
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepValue = targetValue / steps;
    const stepDuration = duration / steps;
    
    let currentValue = 0;
    let currentStep = 0;
    
    const timer = setInterval(() => {
        currentStep++;
        currentValue = Math.min(targetValue, Math.floor(stepValue * currentStep));
        element.textContent = currentValue + '%';
        
        if (currentStep >= steps) {
            clearInterval(timer);
            element.textContent = targetValue + '%';
        }
    }, stepDuration);
}

// Initialize customer logo marquee
function initializeMarquee() {
    const marquee = document.querySelector('.logo-marquee');
    if (!marquee) return;
    
    // Duplicate content for seamless loop
    const marqueeContent = marquee.innerHTML;
    marquee.innerHTML = marqueeContent + marqueeContent;
    
    // Pause animation on hover
    marquee.addEventListener('mouseenter', function() {
        this.style.animationPlayState = 'paused';
    });
    
    marquee.addEventListener('mouseleave', function() {
        this.style.animationPlayState = 'running';
    });
}

// Button click handlers
document.addEventListener('click', function(e) {
    // Handle demo button clicks
    if (e.target.textContent.includes('Book a demo')) {
        handleDemoClick();
    }
    
    // Handle get started button clicks
    if (e.target.textContent.includes('Get started') || e.target.textContent.includes('Start free trial')) {
        handleGetStartedClick();
    }
});

function handleDemoClick() {
    // In a real implementation, this would open a modal or redirect to a booking page
    showNotification('Demo booking would open here!', 'info');
}

function handleGetStartedClick() {
    // In a real implementation, this would redirect to a signup page
    showNotification('Sign-up would start here!', 'success');
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #065f46)' : 'linear-gradient(135deg, #6366f1, #4f46e5)'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC key to close any open dropdowns
    if (e.key === 'Escape') {
        document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const heroVisual = document.querySelector('.hero-visual');
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    if (heroVisual) {
        heroVisual.style.transform = `translateY(${rate}px)`;
    }
});

// Improved mobile responsiveness
function handleResize() {
    const isMobile = window.innerWidth <= 768;
    const navLinks = document.querySelector('.nav-links');
    
    if (isMobile && navLinks) {
        navLinks.style.display = 'none';
    } else if (navLinks) {
        navLinks.style.display = 'flex';
    }
}

window.addEventListener('resize', handleResize);
handleResize(); // Call on load

// Performance optimization: Throttled scroll handler
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttling to scroll-heavy operations
const throttledScrollHandler = throttle(function() {
    // Any heavy scroll operations can go here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loading styles
    const loadingStyle = document.createElement('style');
    loadingStyle.textContent = `
        body:not(.loaded) {
            opacity: 0;
        }
        
        body.loaded {
            opacity: 1;
            transition: opacity 0.5s ease-in-out;
        }
    `;
    document.head.appendChild(loadingStyle);
});

// Console greeting
console.log(`
🚀 Humanitec Website Copy
Built with the Vibe Coding Template
Deployed via Humanitec to GCP

Visit: https://github.com/htc-demo-00-gcp/humanitec-website-copy
`);