// Modal functionality
function openModal() {
    document.getElementById('consultationModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('consultationModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('consultationModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Form submission with enhanced validation
document.getElementById('consultationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const age = document.getElementById('age').value;
    const goal = document.getElementById('healthGoal').value;
    const weight = document.getElementById('weightGoal').value;
    const challenge = document.getElementById('challenge').value.trim();
    
    // Enhanced validation with specific error messages
    if (!name || name.length < 2) {
        showAlert('Please enter your full name (minimum 2 characters)', 'error');
        document.getElementById('fullName').focus();
        return;
    }
    
    if (!email || !isValidEmail(email)) {
        showAlert('Please enter a valid email address (e.g., name@example.com)', 'error');
        document.getElementById('email').focus();
        return;
    }
    
    if (!phone || !isValidPhone(phone)) {
        showAlert('Please enter a valid 10-digit phone number', 'error');
        document.getElementById('phone').focus();
        return;
    }
    
    if (!age) {
        showAlert('Please select your age group', 'error');
        document.getElementById('age').focus();
        return;
    }
    
    if (!goal) {
        showAlert('Please select your primary health goal', 'error');
        document.getElementById('healthGoal').focus();
        return;
    }
    
    if (!weight) {
        showAlert('Please select your weight goal', 'error');
        document.getElementById('weightGoal').focus();
        return;
    }
    
    if (!challenge || challenge.length < 20) {
        showAlert('Please describe your health challenge in detail (minimum 20 characters)', 'error');
        document.getElementById('challenge').focus();
        return;
    }
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Your Request...';
    submitBtn.disabled = true;
    
    // Add loading overlay to form
    const formOverlay = document.createElement('div');
    formOverlay.className = 'form-loading-overlay';
    formOverlay.innerHTML = '<div class="loading-spinner"><i class="fas fa-heart fa-beat"></i><p>Preparing your personalized health assessment...</p></div>';
    this.appendChild(formOverlay);
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        formOverlay.remove();
        showAlert(`🎉 Congratulations ${name}!\n\nYour FREE Health Assessment request has been submitted successfully!\n\n👩‍⚕️ What happens next:\n✅ Pooja will personally review your information within 2 hours\n✅ You'll receive a custom health roadmap via email\n✅ Our team will call you within 24 hours\n✅ We'll schedule your FREE 30-minute consultation\n\n📧 Check your email (including spam folder) for immediate next steps!\n\n🔒 Your information is completely secure and confidential.`, 'success');
        
        // Reset form and close modal
        this.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Auto-close modal after success
        setTimeout(() => {
            closeModal();
        }, 4000);
    }, 2500);
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation function
function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
    const digitsOnly = phone.replace(/\D/g, '');
    return digitsOnly.length >= 10;
}

// Enhanced alert function
function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alert = document.createElement('div');
    alert.className = `custom-alert alert-${type}`;
    alert.innerHTML = `
        <div class="alert-content">
            <div class="alert-icon">
                ${type === 'success' ? '<i class="fas fa-check-circle"></i>' : 
                  type === 'error' ? '<i class="fas fa-exclamation-circle"></i>' : 
                  '<i class="fas fa-info-circle"></i>'}
            </div>
            <div class="alert-message">${message.replace(/\n/g, '<br>')}</div>
            <button class="alert-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(alert);
    
    // Auto remove after 8 seconds for success, 5 seconds for others
    setTimeout(() => {
        if (alert.parentElement) {
            alert.remove();
        }
    }, type === 'success' ? 8000 : 5000);
}

// FAQ Toggle functionality
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const question = faqItem.querySelector('.faq-question');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.querySelector('.faq-answer').classList.remove('active');
            item.querySelector('.faq-question').classList.remove('active');
        }
    });
    
    // Toggle current FAQ item
    answer.classList.toggle('active');
    question.classList.toggle('active');
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            const hamburger = document.querySelector('.hamburger');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Navbar scroll effect with enhanced styling
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const scrolled = window.scrollY > 50;
    
    if (scrolled) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 5px 30px rgba(0,0,0,0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    }
});

// Enhanced Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Add special animations for different elements
            if (entry.target.classList.contains('stat-number')) {
                animateNumber(entry.target);
            }
            
            if (entry.target.classList.contains('step')) {
                entry.target.style.animationDelay = `${Array.from(entry.target.parentElement.children).indexOf(entry.target) * 0.2}s`;
                entry.target.classList.add('animate-step');
            }
        }
    });
}, observerOptions);

// Number animation function
function animateNumber(element) {
    const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        const suffix = element.textContent.includes('+') ? '+' : 
                      element.textContent.includes('%') ? '%' : '';
        element.textContent = Math.floor(current) + suffix;
    }, 16);
}

// Counter animation function
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        const suffix = element.textContent.includes('+') ? '+' : 
                      element.textContent.includes('%') ? '%' : '';
        element.textContent = Math.floor(current) + suffix;
    }, 16);
}

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function() {
    // Counter animation for statistics
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
    
    // Add loading animation to page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Video play tracking (for analytics)
document.querySelectorAll('video').forEach(video => {
    video.addEventListener('play', function() {
        console.log('Video played:', this.poster || 'Unknown video');
        // Add analytics tracking here if needed
    });
});

// Enhanced form field interactions
document.addEventListener('DOMContentLoaded', function() {
    // Form field enhancements
    document.querySelectorAll('#consultationForm input, #consultationForm select, #consultationForm textarea').forEach(field => {
        field.addEventListener('focus', function() {
            this.parentElement.classList.add('field-focused');
            // Remove any previous error styling
            this.classList.remove('field-error');
        });
        
        field.addEventListener('blur', function() {
            this.parentElement.classList.remove('field-focused');
            if (this.value.trim()) {
                this.classList.add('field-filled');
            } else {
                this.classList.remove('field-filled');
            }
        });
        
        // Real-time validation feedback
        field.addEventListener('input', function() {
            if (this.type === 'email' && this.value) {
                if (isValidEmail(this.value)) {
                    this.classList.add('field-valid');
                    this.classList.remove('field-error');
                } else {
                    this.classList.remove('field-valid');
                }
            }
            
            if (this.type === 'tel' && this.value) {
                if (isValidPhone(this.value)) {
                    this.classList.add('field-valid');
                    this.classList.remove('field-error');
                } else {
                    this.classList.remove('field-valid');
                }
            }
        });
    });
});

// Add custom styles for alerts and form enhancements
const alertStyles = `
    .custom-alert {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        max-width: 450px;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        animation: slideInRight 0.4s ease;
        backdrop-filter: blur(15px);
    }
    
    .alert-success {
        background: linear-gradient(135deg, rgba(40, 167, 69, 0.95), rgba(32, 201, 151, 0.95));
        color: white;
        border: 2px solid rgba(255, 255, 255, 0.2);
    }
    
    .alert-error {
        background: linear-gradient(135deg, rgba(220, 53, 69, 0.95), rgba(255, 107, 53, 0.95));
        color: white;
        border: 2px solid rgba(255, 255, 255, 0.2);
    }
    
    .alert-content {
        padding: 25px;
        display: flex;
        align-items: flex-start;
        gap: 15px;
        position: relative;
    }
    
    .alert-icon {
        font-size: 1.8rem;
        flex-shrink: 0;
        margin-top: 2px;
    }
    
    .alert-message {
        flex: 1;
        line-height: 1.6;
        font-weight: 500;
        font-size: 0.95rem;
    }
    
    .alert-close {
        background: rgba(255, 255, 255, 0.1);
        border: none;
        color: inherit;
        cursor: pointer;
        font-size: 1.2rem;
        padding: 8px;
        border-radius: 50%;
        transition: all 0.3s ease;
        flex-shrink: 0;
        width: 35px;
        height: 35px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .alert-close:hover {
        background: rgba(255, 255, 255, 0.2);
        transform: rotate(90deg);
    }
    
    .form-loading-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 15px;
        backdrop-filter: blur(5px);
    }
    
    .loading-spinner {
        text-align: center;
        color: #667eea;
    }
    
    .loading-spinner i {
        font-size: 3rem;
        margin-bottom: 15px;
        display: block;
        animation: heartbeat 1.5s ease-in-out infinite;
    }
    
    .loading-spinner p {
        font-size: 1.1rem;
        font-weight: 600;
        margin: 0;
    }
    
    @keyframes heartbeat {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    .field-valid {
        border-color: #28a745 !important;
        box-shadow: 0 0 0 3px rgba(40, 167, 69, 0.1) !important;
    }
    
    .field-error {
        border-color: #dc3545 !important;
        box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1) !important;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%) scale(0.9);
            opacity: 0;
        }
        to {
            transform: translateX(0) scale(1);
            opacity: 1;
        }
    }
    
    @media (max-width: 480px) {
        .custom-alert {
            right: 10px;
            left: 10px;
            max-width: none;
        }
    }
    
    /* Floating Contact Buttons */
    .floating-buttons {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 1000;
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
    
    .whatsapp-btn, .call-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        text-decoration: none;
        box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
        animation: blink 2s infinite;
        backdrop-filter: blur(10px);
    }
    
    .whatsapp-btn {
        background: linear-gradient(45deg, #25D366, #128C7E);
        color: white;
    }
    
    .call-btn {
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
    }
    
    .whatsapp-btn:hover, .call-btn:hover {
        transform: translateY(-3px) scale(1.05);
        box-shadow: 0 12px 35px rgba(0,0,0,0.3);
        animation: none;
    }
    
    .floating-buttons i {
        font-size: 1.2rem;
    }
    
    @keyframes blink {
        0%, 50% { opacity: 1; transform: scale(1); }
        25% { opacity: 0.7; transform: scale(1.1); }
        75% { opacity: 1; transform: scale(0.95); }
    }
    
    @media (max-width: 768px) {
        .floating-buttons {
            right: 15px;
            bottom: 15px;
        }
        
        .whatsapp-btn, .call-btn {
            width: 50px;
            height: 50px;
        }
        
        .floating-buttons i {
            font-size: 1rem;
        }
    }
    
    /* Contact Us Section */
    .contact-us {
        padding: 100px 0;
        background: white;
    }
    
    .contact-header {
        text-align: center;
        margin-bottom: 60px;
    }
    
    .contact-header h2 {
        font-size: 2.8rem;
        color: #333;
        margin-bottom: 15px;
    }
    
    .contact-header p {
        font-size: 1.2rem;
        color: #666;
    }
    
    .contact-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: start;
    }
    
    .contact-left {
        display: flex;
        flex-direction: column;
        gap: 30px;
    }
    
    .contact-info {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }
    
    .info-item {
        display: flex;
        align-items: flex-start;
        gap: 20px;
        padding: 25px;
        background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
        border-radius: 15px;
        border-left: 4px solid #667eea;
    }
    
    .info-item i {
        font-size: 1.5rem;
        color: #667eea;
        margin-top: 5px;
    }
    
    .info-item h4 {
        color: #333;
        margin-bottom: 8px;
        font-size: 1.2rem;
    }
    
    .info-item p {
        color: #666;
        margin: 0;
        line-height: 1.6;
    }
    
    .contact-form {
        background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
        padding: 40px;
        border-radius: 20px;
        box-shadow: 0 15px 35px rgba(0,0,0,0.1);
    }
    
    #contactForm {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }
    
    #contactForm input,
    #contactForm textarea {
        padding: 15px;
        border: 2px solid #e1e5f2;
        border-radius: 10px;
        font-size: 1rem;
        font-family: inherit;
        transition: border-color 0.3s ease;
    }
    
    #contactForm input:focus,
    #contactForm textarea:focus {
        outline: none;
        border-color: #667eea;
    }
    
    /* Map */
    .map-container {
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        margin-top: 20px;
    }
    
    .map-container iframe {
        width: 100%;
        height: 250px;
        border: none;
    }
    
    /* Footer */
    .footer {
        background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
        color: white;
        padding: 60px 0 20px;
    }
    
    .footer-content {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 40px;
        margin-bottom: 40px;
    }
    
    .footer-section h3 {
        color: #667eea;
        margin-bottom: 20px;
        font-size: 1.5rem;
    }
    
    .footer-section h4 {
        color: white;
        margin-bottom: 15px;
        font-size: 1.2rem;
    }
    
    .footer-section p {
        color: #bdc3c7;
        line-height: 1.6;
        margin-bottom: 20px;
    }
    
    .footer-section ul {
        list-style: none;
    }
    
    .footer-section ul li {
        margin-bottom: 10px;
    }
    
    .footer-section ul li a {
        color: #bdc3c7;
        text-decoration: none;
        transition: color 0.3s ease;
    }
    
    .footer-section ul li a:hover {
        color: #667eea;
    }
    
    .social-links {
        display: flex;
        gap: 15px;
    }
    
    .social-links a {
        width: 40px;
        height: 40px;
        background: #667eea;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        text-decoration: none;
        transition: all 0.3s ease;
    }
    
    .social-links a:hover {
        background: #764ba2;
        transform: translateY(-3px);
    }
    
    .contact-details p {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
        color: #bdc3c7;
    }
    
    .contact-details i {
        color: #667eea;
        width: 20px;
    }
    
    .footer-bottom {
        border-top: 1px solid #34495e;
        padding-top: 20px;
        text-align: center;
    }
    
    .footer-bottom p {
        color: #bdc3c7;
        margin: 0;
    }
    
    @media (max-width: 768px) {
        .contact-content {
            grid-template-columns: 1fr;
            gap: 40px;
        }
        
        .contact-form {
            padding: 25px;
        }
        

        
        .footer-content {
            grid-template-columns: 1fr;
            gap: 30px;
        }
    }
`;

// Inject alert styles
const styleSheet = document.createElement('style');
styleSheet.textContent = alertStyles;
document.head.appendChild(styleSheet);

// Preload critical images for better performance
const criticalImages = [
    'Images/logo.png',
    'Images/pooja-hero.jpg',
    'Images/pooja-about.jpg',
    'Images/transformation-1.jpg',
    'Images/transformation-2.jpg',
    'Images/transformation-3.jpg',
    'Images/transformation-4.jpg'
];

criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

// Transformation Slider Functionality
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.transformation-slide');
const dots = document.querySelectorAll('.dot');
let slideInterval;

// Change slide function
function changeSlide(direction) {
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    }
    if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    updateSlider();
    resetAutoSlide();
}

// Go to specific slide
function currentSlide(slideIndex) {
    currentSlideIndex = slideIndex - 1;
    updateSlider();
    resetAutoSlide();
}

// Update slider position and dots
function updateSlider() {
    const track = document.getElementById('transformationTrack');
    const translateX = -currentSlideIndex * 100;
    track.style.transform = `translateX(${translateX}%)`;
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlideIndex);
    });
    
    // Update slides
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlideIndex);
    });
}

// Auto slide functionality
function startAutoSlide() {
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 4000); // Change slide every 4 seconds
}

// Reset auto slide timer
function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// Pause auto slide on hover
function pauseAutoSlide() {
    clearInterval(slideInterval);
}

// Initialize slider
document.addEventListener('DOMContentLoaded', function() {
    // Start auto slide
    startAutoSlide();
    
    // Pause on hover
    const sliderContainer = document.querySelector('.transformation-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', pauseAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }
    
    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;
    
    const track = document.getElementById('transformationTrack');
    if (track) {
        track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        track.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            handleSwipe();
        });
    }
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                changeSlide(1); // Swipe left - next slide
            } else {
                changeSlide(-1); // Swipe right - previous slide
            }
        }
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
        changeSlide(1);
    }
});

// Audience Grid Layout (No slider needed) (4 cards visible, 5 total)
let currentAudienceSlideIndex = 0;
const audienceCards = document.querySelectorAll('.audience-card');
const audienceDots = document.querySelectorAll('.audience-slider .slider-dots .dot');
let audienceSlideInterval;
const maxAudienceSlides = 2; // 5 cards - 4 visible = 2 positions

// Change audience slide function
function changeAudienceSlide(direction) {
    currentAudienceSlideIndex += direction;
    
    if (currentAudienceSlideIndex >= maxAudienceSlides) {
        currentAudienceSlideIndex = 0;
    }
    if (currentAudienceSlideIndex < 0) {
        currentAudienceSlideIndex = maxAudienceSlides - 1;
    }
    
    updateAudienceSlider();
    resetAudienceAutoSlide();
}

// Go to specific audience slide
function currentAudienceSlide(slideIndex) {
    currentAudienceSlideIndex = slideIndex;
    updateAudienceSlider();
    resetAudienceAutoSlide();
}

// Update audience slider position and dots
function updateAudienceSlider() {
    const track = document.getElementById('audienceTrack');
    const cardWidth = 25; // Each card is 25% width
    const translateX = -currentAudienceSlideIndex * cardWidth;
    track.style.transform = `translateX(${translateX}%)`;
    
    // Update dots
    audienceDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentAudienceSlideIndex);
    });
}

// Auto slide functionality for audience
function startAudienceAutoSlide() {
    audienceSlideInterval = setInterval(() => {
        changeAudienceSlide(1);
    }, 4000);
}

// Reset auto slide timer for audience
function resetAudienceAutoSlide() {
    clearInterval(audienceSlideInterval);
    startAudienceAutoSlide();
}

// Pause auto slide on hover for audience
function pauseAudienceAutoSlide() {
    clearInterval(audienceSlideInterval);
}

// Initialize audience slider
document.addEventListener('DOMContentLoaded', function() {
    // Start auto slide for audience
    if (audienceCards.length > 0) {
        startAudienceAutoSlide();
        
        // Pause on hover
        const audienceSliderContainer = document.querySelector('.audience-slider');
        if (audienceSliderContainer) {
            audienceSliderContainer.addEventListener('mouseenter', pauseAudienceAutoSlide);
            audienceSliderContainer.addEventListener('mouseleave', startAudienceAutoSlide);
        }
    }
});

console.log('🚀 Pooja Health Coach website loaded successfully!');
console.log('📧 For support: contact@poojahealthcoach.com');
console.log('🌟 Ready to transform lives!');
console.log('🎠 Transformation slider initialized with auto-play!');
console.log('👥 Audience grid layout initialized!');