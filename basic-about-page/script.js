/* ===================================
   JAVASCRIPT FOR AADVIK ABOUT PAGE
   Beginner-friendly with comments
   =================================== */


/* --- DARK MODE TOGGLE --- */
function toggleTheme() {
    // Toggle 'dark' class on the body element
    document.body.classList.toggle('dark');
    
    // Save preference to localStorage (browser memory)
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Check saved theme when page loads
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    // If user previously selected dark mode, apply it
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
    }
    
    // Also check if user's system prefers dark mode
    if (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark');
    }
}

// Run when page loads
loadSavedTheme();


/* --- MOBILE MENU TOGGLE --- */
function toggleMobileMenu() {
    // Get the nav links element
    const navLinks = document.getElementById('navLinks');
    
    // Toggle 'active' class to show/hide menu
    navLinks.classList.toggle('active');
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.getElementById('navLinks');
        navLinks.classList.remove('active');
    });
});


/* --- SERVICE TABS (Mobile) --- */
function showService(serviceId) {
    // Get all tab buttons and service cards
    const tabs = document.querySelectorAll('.tab-btn');
    const cards = document.querySelectorAll('.service-card');
    
    // Remove 'active' class from all tabs
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Add 'active' class to clicked tab
    event.target.classList.add('active');
    
    // On mobile, show only the selected service card
    if (window.innerWidth <= 768) {
        cards.forEach(card => {
            if (card.id === serviceId) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Reset service cards when resizing to desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        document.querySelectorAll('.service-card').forEach(card => {
            card.style.display = 'block';
        });
    }
});


/* --- SCROLL ANIMATIONS --- */
// This adds animation when elements come into view
function handleScrollAnimation() {
    const elements = document.querySelectorAll('.service-card, .feature-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        // If element is in viewport, add animation
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Run on scroll
window.addEventListener('scroll', handleScrollAnimation);

// Run once on page load
handleScrollAnimation();


/* --- NAVBAR BACKGROUND ON SCROLL --- */
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
}

window.addEventListener('scroll', handleNavbarScroll);


/* --- SMOOTH SCROLL FOR ANCHOR LINKS --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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


/* --- CONSOLE MESSAGE FOR DEVELOPERS --- */
console.log('%c AADVIK ASSET DISTRIBUTION ', 'background: #10B981; color: white; font-size: 16px; padding: 10px;');
console.log('Welcome! This page was built with HTML, CSS, and JavaScript.');
console.log('For support, contact: reachus@aadvikasset.com');
