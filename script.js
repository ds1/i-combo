// i-Combo Pitch Submission Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initForm();
    initTaglineCounter();
    initScrollAnimations();
});

// Smooth scroll navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.9)';
        }
    });
}

// Form handling
function initForm() {
    const form = document.getElementById('pitch-form');
    const formSuccess = document.getElementById('form-success');

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate form
        if (!validateForm(form)) {
            return;
        }

        // Collect form data
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Log submission (in production, this would send to a server)
        console.log('Pitch Submission:', data);

        // Show success message
        showSuccess(form, formSuccess);

        // Store in localStorage for demo purposes
        storePitch(data);
    });

    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

// Form validation
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Remove existing error styling
    field.classList.remove('error');
    removeErrorMessage(field);

    // Required field check
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }

    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }

    // URL validation
    if (field.type === 'url' && value) {
        try {
            new URL(value);
        } catch {
            isValid = false;
            errorMessage = 'Please enter a valid URL';
        }
    }

    // Checkbox validation
    if (field.type === 'checkbox' && field.hasAttribute('required') && !field.checked) {
        isValid = false;
        errorMessage = 'You must agree to the terms';
    }

    // Show error if invalid
    if (!isValid) {
        field.classList.add('error');
        showErrorMessage(field, errorMessage);
    }

    return isValid;
}

function showErrorMessage(field, message) {
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.textContent = message;
        return;
    }

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #EF4444; font-size: 0.8rem; margin-top: 4px;';
    field.parentNode.appendChild(errorDiv);
}

function removeErrorMessage(field) {
    const errorDiv = field.parentNode.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Show success state
function showSuccess(form, successElement) {
    // Animate form out
    form.style.opacity = '0';
    form.style.transform = 'translateY(-20px)';
    form.style.transition = 'all 0.3s ease';

    setTimeout(() => {
        form.style.display = 'none';
        successElement.classList.remove('hidden');
        successElement.style.opacity = '0';
        successElement.style.transform = 'translateY(20px)';

        // Animate success in
        setTimeout(() => {
            successElement.style.transition = 'all 0.5s ease';
            successElement.style.opacity = '1';
            successElement.style.transform = 'translateY(0)';
        }, 50);
    }, 300);

    // Scroll to success message
    setTimeout(() => {
        successElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 400);
}

// Tagline character counter
function initTaglineCounter() {
    const taglineInput = document.getElementById('tagline');
    const taglineCount = document.getElementById('tagline-count');

    if (!taglineInput || !taglineCount) return;

    taglineInput.addEventListener('input', function() {
        const count = this.value.length;
        taglineCount.textContent = count;

        if (count > 90) {
            taglineCount.style.color = '#F59E0B';
        } else if (count === 100) {
            taglineCount.style.color = '#EF4444';
        } else {
            taglineCount.style.color = '#7A7A9A';
        }
    });
}

// Store pitch in localStorage (demo purposes)
function storePitch(data) {
    const pitches = JSON.parse(localStorage.getItem('icombo_pitches') || '[]');
    data.submittedAt = new Date().toISOString();
    data.id = generateId();
    pitches.push(data);
    localStorage.setItem('icombo_pitches', JSON.stringify(pitches));
}

function generateId() {
    return 'pitch_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const animateElements = document.querySelectorAll('.step-card, .prize-content, .form-container');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        .form-group input.error,
        .form-group textarea.error,
        .form-group select.error {
            border-color: #EF4444;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);
        }
    `;
    document.head.appendChild(style);
}

// Utility: Debounce function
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
