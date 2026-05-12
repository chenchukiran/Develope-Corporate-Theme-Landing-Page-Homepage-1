// ======================================
// PERFORMANCE UTILITIES
// ======================================

const debounce = (func, delay = 200) => {
    let timeoutId;

    return (...args) => {
        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
            func(...args);
        }, delay);
    };
};

const throttle = (func, limit = 100) => {
    let waiting = false;

    return (...args) => {
        if (!waiting) {
            func(...args);

            waiting = true;

            setTimeout(() => {
                waiting = false;
            }, limit);
        }
    };
};

// ======================================
// DOM READY
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // NAVBAR SCROLL
    // ======================================

    const navbar = document.querySelector(".navbar");

    let lastScroll = 0;

    const handleNavbarScroll = throttle(() => {

        if (!navbar) return;

        const currentScroll = window.scrollY;

        if (currentScroll > 100) {

            if (currentScroll > lastScroll) {

                navbar.classList.add("scroll-hide");
                navbar.classList.remove("scroll-show");

            } else {

                navbar.classList.add("scroll-show");
                navbar.classList.remove("scroll-hide");
            }

        } else {

            navbar.classList.remove("scroll-hide");
            navbar.classList.add("scroll-show");
        }

        lastScroll = currentScroll;

    }, 100);

    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });

    // ======================================
    // HERO SLIDER
    // ======================================

    const slides = document.querySelectorAll(".slide");
    const heroSlider = document.querySelector(".hero-slider");

    let currentSlide = 0;
    let sliderTimeout;

    let touchStartX = 0;
    let touchEndX = 0;

    const showSlide = (index) => {

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        slides[index]?.classList.add("active");
    };

    const nextSlide = () => {

        currentSlide = (currentSlide + 1) % slides.length;

        showSlide(currentSlide);

        startAutoSlide();
    };

    const prevSlide = () => {

        currentSlide =
            (currentSlide - 1 + slides.length) % slides.length;

        showSlide(currentSlide);

        startAutoSlide();
    };

    const startAutoSlide = () => {

        clearTimeout(sliderTimeout);

        if (slides.length > 1) {

            sliderTimeout = setTimeout(() => {
                nextSlide();
            }, 4000);
        }
    };

    // INIT SLIDER
    if (slides.length > 0) {

        showSlide(currentSlide);

        startAutoSlide();
    }

    // TOUCH SUPPORT
    if (heroSlider) {

        heroSlider.addEventListener("touchstart", (e) => {

            touchStartX = e.changedTouches[0].screenX;
        });

        heroSlider.addEventListener("touchend", (e) => {

            touchEndX = e.changedTouches[0].screenX;

            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > 50) {

                diff > 0 ? nextSlide() : prevSlide();
            }
        });
    }

    // ======================================
    // MOBILE MENU
    // ======================================

    const hamburgerMenu = document.getElementById("hamburgerMenu");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeMenuBtn = document.getElementById("closeMenu");
    const mobileMenuBackdrop = document.getElementById("mobileMenuBackdrop");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

    let menuTouchStart = 0;
    let menuTouchEnd = 0;

    const openMobileMenu = () => {
        if (!mobileMenu) return;

        hamburgerMenu?.classList.add("active");
        mobileMenu.classList.add("active");
        mobileMenuBackdrop?.classList.add("active");
        document.body.style.overflow = "hidden";
        document.body.style.touchAction = "none";
    };

    const closeMobileMenu = () => {
        if (!mobileMenu) return;

        hamburgerMenu?.classList.remove("active");
        mobileMenu?.classList.remove("active");
        mobileMenuBackdrop?.classList.remove("active");
        document.body.style.overflow = "";
        document.body.style.touchAction = "";
    };

    const toggleMobileMenu = () => {
        mobileMenu?.classList.contains("active") ? closeMobileMenu() : openMobileMenu();
    };

    // HAMBURGER CLICK
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleMobileMenu();
        });
    }

    // CLOSE BUTTON
    if (closeMenuBtn) {
        closeMenuBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeMobileMenu();
        });
    }

    // BACKDROP CLICK
    if (mobileMenuBackdrop) {
        mobileMenuBackdrop.addEventListener("click", closeMobileMenu);
    }

    // NAV LINKS CLOSE
    mobileNavLinks.forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    // ESC KEY CLOSE
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeMobileMenu();
        }
    });

    // SWIPE TO CLOSE MENU
    if (mobileMenu) {
        mobileMenu.addEventListener("touchstart", (e) => {
            menuTouchStart = e.changedTouches[0].screenX;
        }, { passive: true });

        mobileMenu.addEventListener("touchend", (e) => {
            menuTouchEnd = e.changedTouches[0].screenX;
            const diff = menuTouchStart - menuTouchEnd;
            if (diff > 100) {
                closeMobileMenu();
            }
        }, { passive: true });
    }

    // ======================================
    // SCROLL BUTTONS
    // ======================================

    const scrollUpBtn =
        document.getElementById("scrollUpBtn");

    const scrollDownBtn =
        document.getElementById("scrollDownBtn");

    scrollUpBtn?.addEventListener("click", () => {

        window.scrollBy({
            top: -window.innerHeight * 0.8,
            behavior: "smooth"
        });
    });

    scrollDownBtn?.addEventListener("click", () => {

        window.scrollBy({
            top: window.innerHeight * 0.8,
            behavior: "smooth"
        });
    });

    // ======================================
    // INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
    // ======================================

    const observerOptions = {
        threshold: [0, 0.1, 0.5],
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
            }
        });
    }, observerOptions);

    // ======================================
    // APPLY ANIMATIONS TO ALL SECTIONS AND CARDS
    // ======================================

    // Animate section headers
    document.querySelectorAll(".section-header").forEach(header => {
        header.classList.add("scroll-animate");
        observer.observe(header);
    });

    // Animate all cards and items in sections
    document.querySelectorAll(
        ".feature-item, .why-card, .service-card, .stat-box, .process-card, " +
        ".testimonial-card, .blog-card, .package-card, .offer-card, .team-member, " +
        ".timeline-item, .contact-box, .page-header, .cta-content"
    ).forEach((element, index) => {
        element.classList.add("scroll-animate-stagger");
        element.style.animationDelay = `${Math.min(index * 0.08, 0.4)}s`;
        observer.observe(element);
    });

    // Animate hero content
    document.querySelectorAll(".hero-content").forEach(content => {
        content.classList.add("scroll-animate");
        observer.observe(content);
    });

    // Animate specific elements with left/right animations
    document.querySelectorAll(".about-text, .about-image").forEach((element, index) => {
        if (element.classList.contains("about-text")) {
            element.classList.add("scroll-animate-left");
        } else {
            element.classList.add("scroll-animate-right");
        }
        observer.observe(element);
    });


    // ======================================
    // SMOOTH SCROLL LINKS
    // ======================================

    document.querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener("click", function (e) {

                const href = this.getAttribute("href");

                if (href !== "#") {

                    e.preventDefault();

                    const target =
                        document.querySelector(href);

                    target?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            });
        });

    // ======================================
    // REDUCED MOTION SUPPORT
    // ======================================

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        document.documentElement.style.scrollBehavior =
            "auto";
    }

    // ======================================
    // RESIZE HANDLER
    // ======================================

    const handleResize = debounce(() => {

        if (
            window.innerWidth > 768 &&
            mobileMenu?.classList.contains("active")
        ) {

            closeMobileMenu();
        }

    }, 250);

    window.addEventListener("resize", handleResize);
});