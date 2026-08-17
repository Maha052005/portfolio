/* ==========================================================================
   Portfolio Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initScrollEffects();
    initTypingEffect();
    initRouter();
});

/* ==========================================================================
   Theme Management (Light / Dark Mode)
   ========================================================================== */
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        htmlElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    }

    // Toggle theme action
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

/* ==========================================================================
   Mobile Menu Toggle
   ========================================================================== */
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Toggle icon state if needed (aria-label changes)
        const isActive = navMenu.classList.contains('active');
        mobileToggle.setAttribute('aria-label', isActive ? 'Close menu' : 'Open menu');
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.setAttribute('aria-label', 'Open menu');
        });
    });

    // Close menu when clicking outside header
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#main-header') && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileToggle.setAttribute('aria-label', 'Open menu');
        }
    });
}

/* ==========================================================================
   Scroll Effects (Active nav highlighting & header resize)
   ========================================================================== */
function initScrollEffects() {
    const header = document.getElementById('main-header');

    // Header border/shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.3)';
            header.style.padding = '0';
        } else {
            header.style.boxShadow = 'none';
            header.style.padding = 'initial';
        }
    });
}

/* ==========================================================================
   Typing Animation in Hero Header
   ========================================================================== */
function initTypingEffect() {
    const targetElement = document.querySelector('.hero-typed');
    if (!targetElement) return;

    const words = ["Computer Science Engineer", "Full Stack Developer", "Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            targetElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            targetElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        // Check conditions
        if (!isDeleting && charIndex === currentWord.length) {
            // Finished typing word, pause before deleting
            isDeleting = true;
            typingSpeed = 2000; 
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting, move to next word
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typewriter loop
    setTimeout(type, 1000);
}

/* ==========================================================================
   Skills Level Animation on Scroll Into View
   ========================================================================== */
/* ==========================================================================
   SPA Routing & Page Switching Logic
   ========================================================================== */
function initRouter() {
    const pageIds = ['home', 'about', 'education', 'skills', 'projects', 'experience', 'contact'];
    
    function navigate() {
        const hash = window.location.hash.replace('#', '') || 'home';
        const targetId = pageIds.includes(hash) ? hash : 'home';
        
        pageIds.forEach(id => {
            const section = document.getElementById(id);
            if (section) {
                if (id === targetId) {
                    section.classList.remove('page-hidden');
                    section.classList.add('page-active');
                    
                } else {
                    section.classList.add('page-hidden');
                    section.classList.remove('page-active');
                }
            }
        });
        
        // Update navigation link active states
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${targetId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Scroll back to top immediately on navigation
        window.scrollTo({
            top: 0,
            behavior: 'instant'
        });
    }
    
    // Listen for hash changes
    window.addEventListener('hashchange', navigate);
    
    // Initial run on page load
    navigate();
}



/* ==========================================================================
   Project Details Panel Accordion Toggle
   ========================================================================== */
function toggleProjectDetails(detailsId, buttonElement) {
    const detailsPanel = document.getElementById(detailsId);
    if (!detailsPanel) return;

    const isExpanded = detailsPanel.classList.contains('expanded');
    
    if (isExpanded) {
        detailsPanel.classList.remove('expanded');
        buttonElement.setAttribute('aria-expanded', 'false');
        buttonElement.querySelector('span').textContent = 'Read Details';
    } else {
        detailsPanel.classList.add('expanded');
        buttonElement.setAttribute('aria-expanded', 'true');
        buttonElement.querySelector('span').textContent = 'Hide Details';
    }
}

/* ==========================================================================
   Contact Form Validation & Submission
   ========================================================================== */
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = document.getElementById('portfolio-contact-form');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');
    const submitBtn = document.getElementById('form-submit-btn');
    const feedbackBox = document.getElementById('form-feedback-message');
    
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('has-error');
    });

    // Validate Name
    if (!nameInput.value.trim()) {
        nameInput.parentElement.classList.add('has-error');
        isValid = false;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailPattern.test(emailInput.value)) {
        emailInput.parentElement.classList.add('has-error');
        isValid = false;
    }

    // Validate Subject
    if (!subjectInput.value.trim()) {
        subjectInput.parentElement.classList.add('has-error');
        isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim()) {
        messageInput.parentElement.classList.add('has-error');
        isValid = false;
    }

    if (!isValid) return;

    // Simulate submission flow
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.loader-spinner');
    
    // Disable inputs & show loading state
    submitBtn.disabled = true;
    nameInput.disabled = true;
    emailInput.disabled = true;
    subjectInput.disabled = true;
    messageInput.disabled = true;
    
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');

    // Simulate API request delay
    setTimeout(() => {
        // Reset button states
        btnText.classList.remove('hidden');
        btnLoader.classList.add('hidden');
        submitBtn.disabled = false;
        
        // Enable inputs
        nameInput.disabled = false;
        emailInput.disabled = false;
        subjectInput.disabled = false;
        messageInput.disabled = false;
        
        // Show success notification panel
        feedbackBox.classList.remove('hidden');
        
        // Clear inputs
        form.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            feedbackBox.classList.add('hidden');
        }, 5000);
        
    }, 1500);
}
