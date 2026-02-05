// Main JavaScript untuk Portofolio Website

// DOM Elements
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const navbar = document.getElementById('navbar');
const modal = document.getElementById('video-modal');
const closeModalBtn = document.getElementById('close-modal');
const videoFrame = document.getElementById('video-frame');
const navLinks = document.querySelectorAll('a[href^="#"]');
const fadeElements = document.querySelectorAll('.fade-in');

// Mobile Menu Toggle
hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        mobileMenu.classList.add('hidden');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-md');
        navbar.classList.remove('shadow-sm');
    } else {
        navbar.classList.remove('shadow-md');
        navbar.classList.add('shadow-sm');
    }
});

// Smooth scrolling for anchor links
navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Video Modal Functions
function openModal(videoId) {
    videoFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    videoFrame.src = '';
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Event listeners for modal
closeModalBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Scroll animation for fade-in elements
function checkFadeElements() {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        } else {
            element.classList.remove('visible');
        }
    });
}

// Initialize fade elements on load
window.addEventListener('load', () => {
    checkFadeElements();
});

// Check fade elements on scroll
window.addEventListener('scroll', checkFadeElements);

// Form validation for contact form
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all fade elements as visible if they're in viewport on load
    checkFadeElements();

    // Add hover effect to all cards with hover-card class
    const cards = document.querySelectorAll('.hover-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s ease';
        });
    });

    // Download CV button tracking (simulated)
    const downloadCvButtons = document.querySelectorAll('a[href*="Saepurrohman_CV.pdf"]');
    downloadCvButtons.forEach(button => {
        button.addEventListener('click', () => {
            console.log('CV download initiated');
            // In a real implementation, you might want to track this event with analytics
        });
    });
});

// Simulate download CV functionality with a fallback message
document.querySelectorAll('a[href="assets/cv/Saepurrohman_CV.pdf"]').forEach(link => {
    link.addEventListener('click', function (e) {
        // In a real deployment, this would download the actual PDF
        // For GitHub Pages demo, we'll show a message
        if (!document.body.classList.contains('cv-message-added')) {
            const message = document.createElement('div');
            message.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg z-50';
            message.innerHTML = '<i class="fas fa-check-circle mr-2"></i> CV berhasil diunduh (demo)';
            document.body.appendChild(message);
            document.body.classList.add('cv-message-added');

            // Remove message after 3 seconds
            setTimeout(() => {
                message.remove();
                document.body.classList.remove('cv-message-added');
            }, 3000);
        }
    });
});