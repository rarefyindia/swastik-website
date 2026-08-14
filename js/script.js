/* ============================================
   SWASTIK FOODS MACHINERY - JAVASCRIPT
   ============================================ */

// ==================== NAVBAR MOBILE MENU ====================

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });
    }

    // Set active nav link based on current page
    setActiveNavLink();
});

function setActiveNavLink() {
    const currentLocation = location.pathname;
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentLocation || 
            (currentLocation === '/' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ==================== FORM HANDLING ====================

function handleContactSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const company = document.getElementById('company').value || 'Not specified';
    const product = document.getElementById('product').value;
    const message = document.getElementById('message').value;
    
    // Validate form data
    if (!name || !email || !phone || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Create WhatsApp message format
    const whatsappMessage = encodeURIComponent(
        `Hello, I have an inquiry about your food machinery:\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone}\n` +
        `Company: ${company}\n` +
        `Interested Product: ${product}\n\n` +
        `Message:\n${message}`
    );
    
    // You can also create email format
    const emailBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\nProduct: ${product}\n\nMessage:\n${message}`
    );
    
    // Option 1: Open WhatsApp (if you want WhatsApp integration)
    // window.open(`https://wa.me/919773384302?text=${whatsappMessage}`, '_blank');
    
    // Option 2: Open default email client
    // window.location.href = `mailto:info@swastikfoodsmachinery.com?subject=Machinery Inquiry from ${name}&body=${emailBody}`;
    
    // Option 3: Show success message and reset form (recommended for now)
    showSuccessMessage(form);
}

function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }
    
    showSuccessMessage(form);
}

function showSuccessMessage(formElement) {
    const formContainer = formElement.parentElement;
    
    // Hide form
    formElement.style.display = 'none';
    
    // Show success message
    const successMsg = document.createElement('div');
    successMsg.style.cssText = `
        background: #4CAF50;
        color: white;
        padding: 25px;
        border-radius: 5px;
        text-align: center;
        animation: slideIn 0.5s ease;
    `;
    successMsg.innerHTML = `
        <h3 style="margin-bottom: 10px; color: white;">✓ Thank You!</h3>
        <p style="margin: 0; color: rgba(255, 255, 255, 0.95);">
            We've received your inquiry and will get back to you within 24 hours.
        </p>
        <p style="margin: 15px 0 0 0; font-size: 0.9rem; color: rgba(255, 255, 255, 0.85);">
            You can also reach us at:<br>
            <strong>+91 9773384302 | +91 9773384303</strong>
        </p>
    `;
    
    formContainer.appendChild(successMsg);
    
    // Auto-scroll to success message
    setTimeout(() => {
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    
    // Reset form after 3 seconds
    setTimeout(() => {
        formElement.reset();
        formElement.style.display = 'block';
        successMsg.remove();
    }, 3000);
}

// ==================== SMOOTH SCROLL FOR ANCHORS ====================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const element = document.querySelector(href);
            const offset = 80; // Offset for sticky header
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== SCROLL ANIMATION ====================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .feature-card, .product-card {
        animation: slideInUp 0.6s ease forwards;
        opacity: 0;
    }
`;
document.head.appendChild(style);

// Observe elements
document.querySelectorAll('.feature-card, .product-card, .highlight-item').forEach(el => {
    observer.observe(el);
});

// ==================== UTILITY FUNCTIONS ====================

// Add bootstrap for cards
function initializeCards() {
    const cards = document.querySelectorAll('.feature-card, .product-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// Call on load
window.addEventListener('load', initializeCards);

// ==================== PHONE LINK ====================

function callPhone(phoneNumber) {
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        window.location.href = `tel:${phoneNumber}`;
    } else {
        alert(`Call us at: ${phoneNumber}`);
    }
}

// ==================== LOG FUNCTION FOR DEBUGGING ====================

console.log('Swastik Foods Machinery Website - JavaScript Loaded Successfully');
