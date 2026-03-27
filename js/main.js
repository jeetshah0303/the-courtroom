document.addEventListener('DOMContentLoaded', () => {
    
    // --- Set current year in footer ---
    document.getElementById('year').textContent = new Date().getFullYear();

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-btn');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    
    // Changes navbar styling on scroll
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // init on load

    // --- Theme Switching based on Dark Sections ---
    // Specifically for when navbar passes over dark sections like 'locations' and 'sponsors'
    const darkSections = document.querySelectorAll('.bg-secondary');
    
    const navObserverOptions = {
        root: null,
        rootMargin: '-80px 0px -100% 0px', // Just track the top portion where navbar sits
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navbar.classList.add('dark-theme');
            } else {
                // Determine if we actually left it purely or we are still in another dark section
                // A bit complex with multiple dark sections, so simpler check:
                let isOverDark = false;
                darkSections.forEach(sec => {
                    const rect = sec.getBoundingClientRect();
                    // if top is above or at navbar bottom AND bottom is below navbar top
                    if (rect.top <= 80 && rect.bottom >= 0) {
                        isOverDark = true;
                    }
                });
                
                if (!isOverDark) {
                    navbar.classList.remove('dark-theme');
                } else {
                     navbar.classList.add('dark-theme');
                }
            }
        });
    }, navObserverOptions);

    darkSections.forEach(section => {
        navObserver.observe(section);
    });

    // Better implementation of dark theme checker on scroll
    window.addEventListener('scroll', () => {
        let isOverDark = false;
        darkSections.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            // Navbar is 80px fixed at top
            if (rect.top <= 40 && rect.bottom > 40) {
                isOverDark = true;
            }
        });
        
        if (isOverDark) {
            navbar.classList.add('dark-theme');
        } else {
            navbar.classList.remove('dark-theme');
        }
    });


    // --- Scroll Animations (Intersection Observer) ---
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-delay');
    
    const animationObserverOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, animationObserverOptions);

    fadeElements.forEach(element => {
        animationObserver.observe(element);
    });

});
