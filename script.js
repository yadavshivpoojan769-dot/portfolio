// ===== Navigation Toggle =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Navbar Background on Scroll =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Observe project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.classList.add('fade-in');
    observer.observe(card);
});

// Observe skill categories
document.querySelectorAll('.skill-category').forEach(category => {
    category.classList.add('fade-in');
    observer.observe(category);
});

// Observe certification cards
document.querySelectorAll('.cert-card').forEach(card => {
    card.classList.add('fade-in');
    observer.observe(card);
});

// Observe achievement items
document.querySelectorAll('.achievement-item').forEach(item => {
    item.classList.add('fade-in');
    observer.observe(item);
});

// ===== EmailJS Integration =====
// ============================================
// EMAILJS CONFIGURATION
// ============================================
// To enable the contact form, follow these steps:
// 1. Sign up at https://www.emailjs.com/ (free account)
// 2. Create an email service (Gmail, Outlook, etc.) and get your Service ID
// 3. Create an email template with these variables:
//    - {{name}} - Sender's name
//    - {{email}} - Sender's email
//    - {{subject}} - Email subject
//    - {{message}} - Email message
//    Set "To Email" to: mritunjaykumarmukul@gmail.com
// 4. Get your Public Key from Account → General settings
// 5. Replace the placeholders below with your actual values
// ============================================

// EmailJS Configuration - Replace with your actual values
const EMAILJS_CONFIG = {
    public_key: 'jBoNOfSCuWrmQAwv6',      // Replace with your EmailJS Public Key
    service_id: 'service_19348tm',      // Replace with your EmailJS Service ID
    template_id: 'template_dq0307v'     // Replace with your EmailJS Template ID
};

// Initialize EmailJS
(function() {
    // Wait for EmailJS to load, then initialize
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_CONFIG.public_key);
    } else {
        // If EmailJS hasn't loaded yet, wait for it
        window.addEventListener('load', () => {
            if (typeof emailjs !== 'undefined') {
                emailjs.init(EMAILJS_CONFIG.public_key);
            }
        });
    }
})();

// ===== Contact Form Handler =====
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

// Form validation function
function validateForm(name, email, subject, message) {
    const errors = [];
    
    // Trim all inputs
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();
    
    // Validate name
    if (!trimmedName) {
        errors.push('Name is required');
    } else if (trimmedName.length < 2) {
        errors.push('Name must be at least 2 characters');
    }
    
    // Validate email
    if (!trimmedEmail) {
        errors.push('Email is required');
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            errors.push('Please enter a valid email address');
        }
    }
    
    // Validate subject
    if (!trimmedSubject) {
        errors.push('Subject is required');
    } else if (trimmedSubject.length < 3) {
        errors.push('Subject must be at least 3 characters');
    }
    
    // Validate message
    if (!trimmedMessage) {
        errors.push('Message is required');
    } else if (trimmedMessage.length < 10) {
        errors.push('Message must be at least 10 characters');
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors,
        data: {
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage
        }
    };
}

// Form submission handler
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Hide previous messages
    formMessage.style.display = 'none';
    formMessage.className = 'form-message';
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Validate form
    const validation = validateForm(name, email, subject, message);
    
    if (!validation.isValid) {
        // Show validation errors
        formMessage.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${validation.errors[0]}`;
        formMessage.className = 'form-message error';
        formMessage.style.display = 'block';
        return;
    }
    
    // Check if EmailJS is configured (check if still using placeholder values)
    if (EMAILJS_CONFIG.service_id === 'YOUR_SERVICE_ID' || 
        EMAILJS_CONFIG.template_id === 'YOUR_TEMPLATE_ID' ||
        EMAILJS_CONFIG.public_key === 'YOUR_PUBLIC_KEY') {
        formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> EmailJS is not configured. Please contact me directly at mritunjaykumarmukul@gmail.com';
        formMessage.className = 'form-message error';
        formMessage.style.display = 'block';
        return;
    }
    
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
    submitButton.disabled = true;
    formMessage.style.display = 'none';
    
    // Check if EmailJS is loaded
    if (typeof emailjs === 'undefined') {
        formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> EmailJS library is not loaded. Please refresh the page and try again.';
        formMessage.className = 'form-message error';
        formMessage.style.display = 'block';
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
        return;
    }
    
    // Ensure EmailJS is initialized (safe to call multiple times)
    try {
        emailjs.init(EMAILJS_CONFIG.public_key);
    } catch (initError) {
        // Already initialized or error, continue anyway
        console.log('EmailJS init:', initError);
    }
    
    // Prepare email template parameters
    const templateParams = {
        name: validation.data.name,
        email: validation.data.email,
        subject: validation.data.subject,
        message: validation.data.message
    };
    
    try {
        // Send email using EmailJS
        await emailjs.send(
            EMAILJS_CONFIG.service_id,
            EMAILJS_CONFIG.template_id,
            templateParams
        );
        
        // Success - Show success message
        formMessage.innerHTML = '<i class="fas fa-check-circle"></i> Message sent successfully!';
        formMessage.className = 'form-message success';
        formMessage.style.display = 'block';
        
        // Reset form
        contactForm.reset();
        
        // Reset button
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
        
    } catch (error) {
        // Error - Show error message with more details
        let errorMessage = 'Something went wrong. Please try again.';
        
        if (error.text) {
            errorMessage = `Error: ${error.text}`;
        } else if (error.message) {
            errorMessage = `Error: ${error.message}`;
        }
        
        formMessage.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${errorMessage}`;
        formMessage.className = 'form-message error';
        formMessage.style.display = 'block';
        
        // Reset button
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
        
        // Log error for debugging
        console.error('EmailJS Error:', error);
    }
});

// ===== Active Navigation Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== Typing Effect for Hero Title (Optional Enhancement) =====
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    
    function typeWriter() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing effect after a delay
    setTimeout(typeWriter, 1000);
}

// ===== Parallax Effect for Hero Section =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===== Add active class to nav links on click =====
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== Lazy Loading for Images =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== Smooth Page Load Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Console Welcome Message =====
console.log('%c👋 Welcome to Mritunjay Kumar\'s Portfolio!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cFull-Stack App Developer | Flutter • Node.js • MySQL', 'color: #8b5cf6; font-size: 14px;');
console.log('%cLet\'s connect! Email: mritunjaykumarmukul@gmail.com', 'color: #6b7280; font-size: 12px;');

function openModal(modalId) {
    document.getElementById(modalId).style.display = "block";
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}

// Close modal when clicking outside
window.addEventListener("click", function(event) {
    if (event.target.classList.contains("modal")) {
        event.target.style.display = "none";
    }
});



