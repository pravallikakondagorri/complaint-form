document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // --- Form Validation & Logic ---
    const form = document.getElementById('complaintForm');
    const charCount = document.getElementById('charCount');
    const description = document.getElementById('description');
    const successMessage = document.getElementById('successMessage');

    // Character Counter
    description.addEventListener('input', (e) => {
        const length = e.target.value.length;
        charCount.textContent = length;
        if(length > 500) {
            e.target.value = e.target.value.substring(0, 500);
            charCount.textContent = 500;
        }
    });

    // Validation Function
    const validateField = (id, condition) => {
        const field = document.getElementById(id);
        const parent = field.parentElement;
        if (condition) {
            parent.classList.remove('invalid');
            return true;
        } else {
            parent.classList.add('invalid');
            return false;
        }
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Rules
        const nameVal = document.getElementById('name').value.trim();
        const rollVal = document.getElementById('roll').value.trim();
        const emailVal = document.getElementById('email').value.trim();
        const phoneVal = document.getElementById('phone').value.trim();
        const deptVal = document.getElementById('dept').value;
        const catVal = document.getElementById('category').value;
        const dateVal = document.getElementById('date').value;
        const descVal = description.value.trim();

        // RegEx
        const nameRegex = /^[A-Za-z\s]+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\d{10}$/;

        // Validate all fields
        const isNameValid = validateField('name', nameVal !== '' && nameRegex.test(nameVal));
        const isRollValid = validateField('roll', rollVal !== '');
        const isEmailValid = validateField('email', emailRegex.test(emailVal));
        const isPhoneValid = validateField('phone', phoneRegex.test(phoneVal));
        const isDeptValid = validateField('dept', deptVal !== '');
        const isCatValid = validateField('category', catVal !== '');
        const isDateValid = validateField('date', dateVal !== '');
        const isDescValid = validateField('description', descVal.length >= 20);

        if (isNameValid && isRollValid && isEmailValid && isPhoneValid && 
            isDeptValid && isCatValid && isDateValid && isDescValid) {
            
            // Show Success
            successMessage.style.display = 'block';
            form.reset();
            charCount.textContent = '0';
            
            // Remove red borders
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('invalid');
            });

            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        }
    });

    // Reset button handler
    document.getElementById('resetBtn').addEventListener('click', () => {
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('invalid');
        });
        successMessage.style.display = 'none';
        charCount.textContent = '0';
    });

    // --- Lightbox Gallery ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeLightbox = document.querySelector('.close-lightbox');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const caption = item.querySelector('.caption');
            
            lightbox.style.display = 'flex';
            lightboxImg.src = img.src;
            lightboxCaption.textContent = caption.textContent;
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    });

    // Close lightbox on outside click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});