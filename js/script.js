// Hair Botox Birmingham - Main JavaScript

// Navbar Scroll Effect
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        }
    });
});

// Active Navigation Link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 100)) {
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

// Gallery Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filter === 'all') {
                item.classList.remove('hidden');
                item.style.display = 'block';
            } else {
                const category = item.getAttribute('data-category');
                if (category === filter) {
                    item.classList.remove('hidden');
                    item.style.display = 'block';
                } else {
                    item.classList.add('hidden');
                    item.style.display = 'none';
                }
            }
        });
    });
});

// Course Booking Modal - Pre-fill course selection
const courseBookingModal = document.getElementById('courseBookingModal');
if (courseBookingModal) {
    courseBookingModal.addEventListener('show.bs.modal', function (event) {
        const button = event.relatedTarget;
        const course = button.getAttribute('data-course');
        if (course) {
            const courseSelect = document.getElementById('courseSelect');
            courseSelect.value = course;
        }
    });
}

// Treatment Booking Modal - Pre-fill treatment selection
const treatmentBookingModal = document.getElementById('treatmentBookingModal');
if (treatmentBookingModal) {
    treatmentBookingModal.addEventListener('show.bs.modal', function (event) {
        const button = event.relatedTarget;
        const treatment = button.getAttribute('data-treatment');
        if (treatment) {
            const treatmentSelect = document.getElementById('treatmentSelect');
            treatmentSelect.value = treatment;
        }
    });
}

// Course Booking Form Submission
const courseBookingForm = document.getElementById('courseBookingForm');
if (courseBookingForm) {
    courseBookingForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = {
            course: document.getElementById('courseSelect').value,
            date: document.getElementById('courseDate').value,
            name: document.getElementById('courseName').value,
            email: document.getElementById('courseEmail').value,
            phone: document.getElementById('coursePhone').value,
            experience: document.getElementById('experienceLevel').value,
            notes: document.getElementById('courseNotes').value
        };

        // Create WhatsApp message
        const message = `Hi! I'd like to book the ${formData.course} on ${formData.date}.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Experience: ${formData.experience}
${formData.notes ? 'Notes: ' + formData.notes : ''}`;

        const whatsappUrl = `https://wa.me/447366329248?text=${encodeURIComponent(message)}`;

        // Show success message
        alert('Thank you! Redirecting you to WhatsApp to confirm your booking...');

        // Redirect to WhatsApp
        window.open(whatsappUrl, '_blank');

        // Close modal and reset form
        const modal = bootstrap.Modal.getInstance(courseBookingModal);
        modal.hide();
        courseBookingForm.reset();
    });
}

// Treatment Booking Form Submission
const treatmentBookingForm = document.getElementById('treatmentBookingForm');
if (treatmentBookingForm) {
    treatmentBookingForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = {
            treatment: document.getElementById('treatmentSelect').value,
            date: document.getElementById('treatmentDate').value,
            name: document.getElementById('treatmentName').value,
            email: document.getElementById('treatmentEmail').value,
            phone: document.getElementById('treatmentPhone').value,
            hairType: document.getElementById('hairType').value,
            notes: document.getElementById('treatmentNotes').value
        };

        // Create WhatsApp message
        const message = `Hi! I'd like to book a ${formData.treatment} on ${formData.date}.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Hair Type: ${formData.hairType}
${formData.notes ? 'Notes: ' + formData.notes : ''}`;

        const whatsappUrl = `https://wa.me/447366329248?text=${encodeURIComponent(message)}`;

        // Show success message
        alert('Thank you! Redirecting you to WhatsApp to confirm your booking...');

        // Redirect to WhatsApp
        window.open(whatsappUrl, '_blank');

        // Close modal and reset form
        const modal = bootstrap.Modal.getInstance(treatmentBookingModal);
        modal.hide();
        treatmentBookingForm.reset();
    });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            inquiryType: document.getElementById('inquiry-type').value,
            message: document.getElementById('message').value
        };

        // Create WhatsApp message
        const whatsappMessage = `New ${formData.inquiryType} inquiry from website:

Name: ${formData.name}
Email: ${formData.email}
${formData.phone ? 'Phone: ' + formData.phone : ''}

Message: ${formData.message}`;

        const whatsappUrl = `https://wa.me/447366329248?text=${encodeURIComponent(whatsappMessage)}`;

        // Show success message
        alert('Thank you for your message! Redirecting you to WhatsApp...');

        // Redirect to WhatsApp
        window.open(whatsappUrl, '_blank');

        // Reset form
        contactForm.reset();
    });
}

// Lazy Loading for Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.course-card, .treatment-card, .gallery-card, .feature-box').forEach(el => {
    observer.observe(el);
});

// Form Validation Enhancement
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\+\-\(\)]+$/;
    return re.test(phone);
}

// Add real-time validation to email fields
document.querySelectorAll('input[type="email"]').forEach(input => {
    input.addEventListener('blur', function () {
        if (this.value && !validateEmail(this.value)) {
            this.classList.add('is-invalid');
            if (!this.nextElementSibling || !this.nextElementSibling.classList.contains('invalid-feedback')) {
                const feedback = document.createElement('div');
                feedback.className = 'invalid-feedback';
                feedback.textContent = 'Please enter a valid email address';
                this.parentNode.appendChild(feedback);
            }
        } else {
            this.classList.remove('is-invalid');
        }
    });
});

// Add real-time validation to phone fields
document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('blur', function () {
        if (this.value && !validatePhone(this.value)) {
            this.classList.add('is-invalid');
            if (!this.nextElementSibling || !this.nextElementSibling.classList.contains('invalid-feedback')) {
                const feedback = document.createElement('div');
                feedback.className = 'invalid-feedback';
                feedback.textContent = 'Please enter a valid phone number';
                this.parentNode.appendChild(feedback);
            }
        } else {
            this.classList.remove('is-invalid');
        }
    });
});

// Prevent form submission if validation fails
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function (e) {
        const invalidInputs = this.querySelectorAll('.is-invalid');
        if (invalidInputs.length > 0) {
            e.preventDefault();
            e.stopPropagation();
            alert('Please fix the errors in the form before submitting.');
            return false;
        }
    });
});

// Auto-hide alerts after 5 seconds
setTimeout(() => {
    document.querySelectorAll('.alert').forEach(alert => {
        alert.classList.add('fade');
        setTimeout(() => alert.remove(), 500);
    });
}, 5000);

// Back to Top Button removed as per user request

// Console welcome message
console.log('%c🎨 Hair Botox Birmingham - Floractive Training', 'color: #D4AF37; font-size: 20px; font-weight: bold;');
console.log('%cWebsite by Cogniq AI', 'color: #8B4513; font-size: 14px;');
