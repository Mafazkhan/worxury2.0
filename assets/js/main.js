
/* =========================================
   WORXURY — HERO INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const hero = document.querySelector(".hero");
    const heroBackground = document.querySelector(".hero-background");

    const scrollIndicator = document.querySelector(".scroll-indicator");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       1. NAVBAR SCROLL EFFECT
    ===================================== */

    let ticking = false;

    function updateNavbar() {

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

        ticking = false;

    }

    window.addEventListener("scroll", () => {

        if (!ticking) {

            requestAnimationFrame(updateNavbar);

            ticking = true;

        }

    }, { passive: true });

    updateNavbar();


    /* =====================================
       2. MOBILE NAVIGATION
    ===================================== */

    function closeMenu() {

        navLinks.classList.remove("open");

        menuToggle.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    }


    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    document.addEventListener("click", event => {

        if (
            navLinks.classList.contains("open") &&
            !navbar.contains(event.target)
        ) {

            closeMenu();

        }

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 850) {

            closeMenu();

        }

    });


    /* =====================================
       3. HERO ENTRANCE REVEAL
    ===================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if (
        "IntersectionObserver" in window &&
        !reducedMotion
    ) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.1
            }
        );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    /* =====================================
       4. MAGNETIC BUTTON EFFECT
    ===================================== */

    if (!reducedMotion) {

        const magneticElements = document.querySelectorAll(".magnetic");

        magneticElements.forEach(element => {

            element.addEventListener("pointermove", event => {

                if (event.pointerType !== "mouse") return;

                const rect = element.getBoundingClientRect();

                const x =
                    event.clientX - rect.left - rect.width / 2;

                const y =
                    event.clientY - rect.top - rect.height / 2;

                element.style.transform =
                    `translate(${x * 0.12}px, ${y * 0.16}px)`;

            });


            element.addEventListener("pointerleave", () => {

                element.style.transform = "translate(0, 0)";

            });

        });

    }


    /* =====================================
       5. HERO MOUSE PARALLAX
    ===================================== */

    if (
        hero &&
        heroBackground &&
        !reducedMotion &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {

        let frame;

        hero.addEventListener("pointermove", event => {

            if (event.pointerType !== "mouse") return;

            const rect = hero.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) / rect.width - 0.5;

            const y =
                (event.clientY - rect.top) / rect.height - 0.5;

            cancelAnimationFrame(frame);

            frame = requestAnimationFrame(() => {

                heroBackground.style.transform =
                    `scale(1.07) translate(${-x * 15}px, ${-y * 10}px)`;

            });

        });


        hero.addEventListener("pointerleave", () => {

            cancelAnimationFrame(frame);

            heroBackground.style.transform = "scale(1.04)";

        });

    }


    /* =====================================
       6. SCROLL INDICATOR
    ===================================== */

    if (scrollIndicator) {

        window.addEventListener("scroll", () => {

            const scrolled = window.scrollY > 60;

            scrollIndicator.style.opacity =
                scrolled ? "0" : "1";

            scrollIndicator.style.pointerEvents =
                scrolled ? "none" : "auto";

        }, { passive: true });

    }


    /* =====================================
       7. IMAGE LOAD CHECK
    ===================================== */

    const backgroundImage = new Image();

    backgroundImage.src =
        "assets/images/cinematic-hero.jpg";

    backgroundImage.onerror = () => {

        console.warn(
            "WORXURY: Hero image could not be loaded. Check the image path."
        );

    };


    console.log(
        "%c WORXURY ",
        "background:#2457C5;color:white;padding:8px 15px;border-radius:5px;font-size:16px;font-weight:bold;"
    );

    console.log(
        "Premium Home Services | Bangalore"
    );

});


// Services JS start



/* =========================================
   WORXURY — SIGNATURE SERVICES CAROUSEL
   FIXED AUTOPLAY VERSION
========================================= */

(() => {

    const servicesCarousel =
        document.getElementById("servicesCarousel");

    if (!servicesCarousel) return;

    const cards = [
        ...servicesCarousel.querySelectorAll(".service-card")
    ];

    const previousButton =
        document.getElementById("servicePrev");

    const nextButton =
        document.getElementById("serviceNext");

    const currentSlide =
        document.getElementById("currentSlide");

    const progressFill =
        document.getElementById("progressFill");

    const total = cards.length;

    if (
        total === 0 ||
        !previousButton ||
        !nextButton ||
        !currentSlide ||
        !progressFill
    ) return;

    // IMPORTANT: Declare reducedMotion in this scope.
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const AUTOPLAY_DELAY = 6500;

    let activeIndex = 0;
    let autoplayTimer = null;

    let touchStartX = 0;

    let isHovered = false;
    let isFocused = false;


    /* =====================================
       UPDATE CAROUSEL
    ===================================== */

    function updateCarousel() {

        cards.forEach((card, index) => {

            let difference = index - activeIndex;

            if (difference > total / 2) {
                difference -= total;
            }

            if (difference < -total / 2) {
                difference += total;
            }

            let position = "hidden";

            if (difference === 0) {

                position = "active";

            } else if (difference === -1) {

                position = "left";

            } else if (difference === 1) {

                position = "right";

            }

            card.dataset.position = position;

            card.setAttribute(
                "aria-hidden",
                String(position === "hidden")
            );

            card.querySelectorAll("a").forEach(link => {

                link.tabIndex =
                    position === "hidden" ? -1 : 0;

            });

        });


        // Update counter

        currentSlide.textContent =
            String(activeIndex + 1).padStart(2, "0");


        // Update progress

        progressFill.style.width =
            `${((activeIndex + 1) / total) * 100}%`;

    }


    /* =====================================
       NEXT / PREVIOUS
    ===================================== */

    function nextSlide() {

        activeIndex = (activeIndex + 1) % total;

        updateCarousel();

    }

    function previousSlide() {

        activeIndex =
            (activeIndex - 1 + total) % total;

        updateCarousel();

    }


    /* =====================================
       AUTOPLAY ENGINE
    ===================================== */

    function stopAutoplay() {

        if (autoplayTimer !== null) {

            clearInterval(autoplayTimer);

            autoplayTimer = null;

        }

    }


    function startAutoplay() {

        stopAutoplay();

        // Respect accessibility preferences.

        if (prefersReducedMotion.matches) return;

        // Don't run in hidden tabs.

        if (document.hidden) return;

        // Pause while user interacts.

        if (isHovered || isFocused) return;

        // Start automatic carousel.

        autoplayTimer = setInterval(() => {

            nextSlide();

        }, AUTOPLAY_DELAY);

        console.log("WORXURY: Services autoplay started.");

    }


    function restartAutoplay() {

        stopAutoplay();

        startAutoplay();

    }


    /* =====================================
       ARROW BUTTONS
    ===================================== */

    nextButton.addEventListener("click", () => {

        nextSlide();

        restartAutoplay();

    });


    previousButton.addEventListener("click", () => {

        previousSlide();

        restartAutoplay();

    });


    /* =====================================
       CLICK SIDE CARDS
    ===================================== */

    cards.forEach((card, index) => {

        card.addEventListener("click", event => {

            if (event.target.closest("a")) return;

            if (index === activeIndex) return;

            activeIndex = index;

            updateCarousel();

            restartAutoplay();

        });

    });


    /* =====================================
       MOUSE HOVER
    ===================================== */

    servicesCarousel.addEventListener(
        "mouseenter",
        () => {

            isHovered = true;

            stopAutoplay();

        }
    );


    servicesCarousel.addEventListener(
        "mouseleave",
        () => {

            isHovered = false;

            startAutoplay();

        }
    );


    /* =====================================
       TOUCH / SWIPE
    ===================================== */

    servicesCarousel.addEventListener(
        "touchstart",
        event => {

            touchStartX =
                event.changedTouches[0].screenX;

        },
        { passive: true }
    );


    servicesCarousel.addEventListener(
        "touchend",
        event => {

            const touchEndX =
                event.changedTouches[0].screenX;

            const distance =
                touchEndX - touchStartX;

            if (Math.abs(distance) < 45) return;

            if (distance < 0) {

                nextSlide();

            } else {

                previousSlide();

            }

            restartAutoplay();

        },
        { passive: true }
    );


    /* =====================================
       KEYBOARD NAVIGATION
    ===================================== */

    servicesCarousel.addEventListener(
        "keydown",
        event => {

            if (event.key === "ArrowRight") {

                nextSlide();

                restartAutoplay();

            }

            if (event.key === "ArrowLeft") {

                previousSlide();

                restartAutoplay();

            }

        }
    );


    /* =====================================
       FOCUS HANDLING
    ===================================== */

    servicesCarousel.addEventListener(
        "focusin",
        () => {

            isFocused = true;

            stopAutoplay();

        }
    );


    servicesCarousel.addEventListener(
        "focusout",
        () => {

            // Wait until focus has moved to its
            // next element before restarting.

            requestAnimationFrame(() => {

                isFocused =
                    servicesCarousel.contains(
                        document.activeElement
                    );

                startAutoplay();

            });

        }
    );


    /* =====================================
       TAB VISIBILITY
    ===================================== */

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                stopAutoplay();

            } else {

                startAutoplay();

            }

        }
    );


    /* =====================================
       REDUCED MOTION CHANGES
    ===================================== */

    prefersReducedMotion.addEventListener(
        "change",
        () => {

            if (prefersReducedMotion.matches) {

                stopAutoplay();

            } else {

                startAutoplay();

            }

        }
    );


    /* =====================================
       INITIALIZE
    ===================================== */

    updateCarousel();

    startAutoplay();

})();



// Services JS end


/* =========================================
   WORXURY — CINEMATIC SCENE ENGINE V2
========================================= */

(() => {

    const sections = [
        ...document.querySelectorAll("main > section")
    ];

    if (!sections.length) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    if (!("IntersectionObserver" in window)) return;


    // Prepare scene content.

    sections.forEach(section => {

        const elements = section.querySelectorAll(
            "[data-scene-reveal]"
        );

        elements.forEach((element, index) => {

            element.classList.add("scene-reveal");

            element.style.setProperty(
                "--scene-delay",
                `${index * 150}ms`
            );

        });

    });


    // Activate animation only after setup.

    document.documentElement.classList.add(
        "scene-motion-ready"
    );


    // Detect the scene occupying the viewport.

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "scene-is-visible"
                    );

                } else {

                    entry.target.classList.remove(
                        "scene-is-visible"
                    );

                }

            });

        },

        {
            threshold: 0.35
        }

    );


    sections.forEach(section => {

        observer.observe(section);

    });


    // Cinematic background movement.

    const hero = document.querySelector(".hero");

    const background = document.querySelector(
        ".hero-background"
    );

    if (hero && background) {

        let frame = null;

        window.addEventListener("scroll", () => {

            if (frame) return;

            frame = requestAnimationFrame(() => {

                const rect = hero.getBoundingClientRect();

                const progress = Math.max(
                    0,
                    Math.min(1, -rect.top / rect.height)
                );

                background.style.transform =
                    `scale(${1.04 + progress * 0.13})`;

                frame = null;

            });

        }, { passive: true });

    }


    console.log(
        "WORXURY: Cinematic scene engine V2 active."
    );

})();

