/* =========================================
   WORXURY — MAIN SCROLL ENGINE V1
   Full-screen section reveals & snap
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const sections = document.querySelectorAll(
        ".hero, .services-section, .section"
    );

    /* =====================================
       01 — SECTION REVEAL (IntersectionObserver)
    ===================================== */

    if (!reducedMotion) {

        const revealObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                    } else {
                        // Remove when leaving so it re-animates on return
                        entry.target.classList.remove("is-visible");
                    }
                });
            },
            {
                threshold: 0.35,
                rootMargin: "0px 0px -10% 0px"
            }
        );

        sections.forEach(section => {
            revealObserver.observe(section);
        });
    } else {
        // Reduced motion: just show everything
        sections.forEach(section => {
            section.classList.add("is-visible");
        });
    }

    /* =====================================
       02 — HERO EXIT PROGRESS VARIABLE
       (CSS uses --hero-exit for parallax)
    ===================================== */

    const hero = document.querySelector(".hero");

    if (hero && !reducedMotion) {

        let heroFrame = null;

        function updateHeroExit() {
            const rect = hero.getBoundingClientRect();
            const progress = Math.max(
                0,
                Math.min(1, -rect.top / Math.max(hero.offsetHeight, 1))
            );
            hero.style.setProperty("--hero-exit", progress);
            heroFrame = null;
        }

        window.addEventListener("scroll", () => {
            if (heroFrame !== null) return;
            heroFrame = requestAnimationFrame(updateHeroExit);
        }, { passive: true });

        updateHeroExit();
    }

    /* =====================================
       03 — GENERIC ELEMENT REVEALS
       Add class "reveal" to any element
       you want to fade/slide in.
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-up, .reveal-fade, .reveal-stagger > *"
    );

    if (!reducedMotion && revealElements.length) {

        const elementObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-revealed");
                        elementObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -8% 0px"
            }
        );

        revealElements.forEach(el => elementObserver.observe(el));
    }

    console.log(
        "%c WORXURY — SCROLL ENGINE READY ",
        "background:#438BFF;color:white;padding:8px 16px;border-radius:5px;font-weight:bold;"
    );

});