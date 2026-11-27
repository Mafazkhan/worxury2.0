
/* =========================================
   WORXURY — HERO & NAVBAR ENGINE V1
   Stable interaction system
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const hero = document.querySelector(".hero");
    const heroBackground = document.querySelector(
        ".hero-background"
    );

    const scrollIndicator = document.querySelector(
        ".scroll-indicator"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       01 — NAVBAR SCROLL EFFECT
    ===================================== */

    let scrollFrame = null;

    function updateScrollState() {

        const scrollPosition = window.scrollY;

        if (navbar) {

            navbar.classList.toggle(
                "is-scrolled",
                scrollPosition > 40
            );

        }

        if (scrollIndicator) {

            scrollIndicator.classList.toggle(
                "is-hidden",
                scrollPosition > 120
            );

        }

        scrollFrame = null;

    }


    window.addEventListener("scroll", () => {

        if (scrollFrame !== null) return;

        scrollFrame = requestAnimationFrame(
            updateScrollState
        );

    }, { passive: true });


    updateScrollState();


    /* =====================================
       02 — MOBILE NAVIGATION
    ===================================== */

    if (navbar && menuToggle && navLinks) {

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


        function toggleMenu() {

            const isOpen = navLinks.classList.toggle(
                "open"
            );

            menuToggle.classList.toggle(
                "open",
                isOpen
            );

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation"
                    : "Open navigation"
            );

        }


        menuToggle.addEventListener(
            "click",
            toggleMenu
        );


        // Close when a navigation link is selected.

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                closeMenu();

                navLinks.querySelectorAll(".nav-link")
                    .forEach(item => {
                        item.classList.remove("active");
                    });

                link.classList.add("active");

            });

        });


        // Close when clicking outside the navbar.

        document.addEventListener("pointerdown", event => {

            if (
                navLinks.classList.contains("open") &&
                !navbar.contains(event.target)
            ) {

                closeMenu();

            }

        });


        // Escape key support.

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                closeMenu();

            }

        });


        // Reset menu on desktop resize.

        window.addEventListener("resize", () => {

            if (window.innerWidth > 850) {

                closeMenu();

            }

        });

    }


    /* =====================================
       03 — HERO MOUSE PARALLAX
    ===================================== */

    if (
        hero &&
        heroBackground &&
        !reducedMotion &&
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches
    ) {

        let pointerFrame = null;

        hero.addEventListener("pointermove", event => {

            if (event.pointerType !== "mouse") return;

            const rect = hero.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) / rect.width - 0.5;

            const y =
                (event.clientY - rect.top) / rect.height - 0.5;

            if (pointerFrame !== null) {

                cancelAnimationFrame(pointerFrame);

            }

            pointerFrame = requestAnimationFrame(() => {

                heroBackground.style.setProperty(
                    "--move-x",
                    `${-x * 17}px`
                );

                heroBackground.style.setProperty(
                    "--move-y",
                    `${-y * 12}px`
                );

                pointerFrame = null;

            });

        });


        hero.addEventListener("pointerleave", () => {

            heroBackground.style.setProperty(
                "--move-x",
                "0px"
            );

            heroBackground.style.setProperty(
                "--move-y",
                "0px"
            );

        });

    }


    /* =====================================
       04 — BUTTON POINTER GLOW
    ===================================== */

    if (!reducedMotion) {

        document.querySelectorAll(".primary-btn").forEach(
            button => {

                button.addEventListener("pointermove", event => {

                    if (event.pointerType !== "mouse") return;

                    const rect = button.getBoundingClientRect();

                    const x =
                        ((event.clientX - rect.left) / rect.width) * 100;

                    const y =
                        ((event.clientY - rect.top) / rect.height) * 100;

                    button.style.setProperty("--pointer-x", `${x}%`);

                    button.style.setProperty("--pointer-y", `${y}%`);

                });

            }
        );

    }


    /* =====================================
       05 — HERO IMAGE VALIDATION
    ===================================== */

    const imageTest = new Image();

    imageTest.onload = () => {

        console.log(
            "WORXURY: Cinematic hero background loaded."
        );

    };

    imageTest.onerror = () => {

        console.warn(
            "WORXURY: Could not load cinematic-hero.jpg. Check assets/images/."
        );

    };

    imageTest.src = "assets/images/cinematic-hero.jpg";


    /* =====================================
       06 — INITIALIZATION
    ===================================== */

    console.log(
        "%c WORXURY ",
        "background:#2457C5;color:white;padding:9px 18px;border-radius:5px;font-weight:bold;"
    );

    console.log(
        "Premium Home Services | Hero V1 Initialized"
    );

});
