
/* ==================================================
   WORXURY — SERVICES V2 ENGINE
   Independent Scene / Reveal / Carousel
================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".hero, #home");

    const section = document.querySelector("#services");

    const track = document.querySelector("#servicesTrack");

    const cards = track
        ? [...track.querySelectorAll(".service-card")]
        : [];

    const prev = document.querySelector("#servicePrev");

    const next = document.querySelector("#serviceNext");

    const counter = document.querySelector("#serviceCurrent");

    const progress = document.querySelector("#serviceProgress");

    if (!section || !track || !cards.length) return;


    /* ==========================================
       01 — SETTINGS
    ========================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const autoplayDelay = 5000;

    let currentIndex = 0;

    let autoplayTimer = null;

    let resumeTimer = null;

    let sectionVisible = false;

    let hovered = false;

    let focused = false;

    let interacting = false;

    let pageVisible = !document.hidden;

    let programmaticScroll = false;

    let scrollEndTimer = null;


    /* ==========================================
       02 — HERO EXIT ANIMATION
    ========================================== */

    let heroFrame = null;

    function updateHeroExit() {

        if (!hero) return;

        const rect = hero.getBoundingClientRect();

        const progressValue = Math.max(
            0,
            Math.min(
                1,
                -rect.top / Math.max(hero.offsetHeight, 1)
            )
        );

        hero.style.setProperty(
            "--hero-exit",
            progressValue
        );

        heroFrame = null;

    }


    if (hero && !reducedMotion) {

        window.addEventListener("scroll", () => {

            if (heroFrame !== null) return;

            heroFrame = requestAnimationFrame(
                updateHeroExit
            );

        }, { passive: true });

        updateHeroExit();

    }


    /* ==========================================
       03 — SECTION REVEAL
    ========================================== */

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    section.classList.add("is-visible");

                    revealObserver.unobserve(section);

                }

            });

        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -5% 0px"
        }
    );

    revealObserver.observe(section);


    /* ==========================================
       04 — IMAGE ERROR FALLBACK
    ========================================== */

    cards.forEach(card => {

        const img = card.querySelector("img");

        if (!img) return;

        img.addEventListener("error", () => {

            const wrapper = img.closest(".service-image");

            wrapper?.classList.add("image-unavailable");

            img.style.display = "none";

        }, { once: true });

    });


    /* ==========================================
       05 — CAROUSEL POSITION
    ========================================== */

    function getPosition(index) {

        const first = cards[0];

        const selected = cards[index];

        if (!first || !selected) return 0;

        return selected.offsetLeft - first.offsetLeft;

    }


    /* ==========================================
       06 — UPDATE NAVIGATION
    ========================================== */

    function updateUI() {

        if (counter) {

            counter.textContent = String(
                currentIndex + 1
            ).padStart(2, "0");

        }

        if (progress) {

            progress.style.width =
                `${((currentIndex + 1) / cards.length) * 100}%`;

        }

        if (prev) {

            prev.disabled = currentIndex === 0;

        }

        if (next) {

            next.disabled =
                currentIndex === cards.length - 1;

        }

    }


    /* ==========================================
       07 — GO TO SLIDE
    ========================================== */

    function goToSlide(index, smooth = true) {

        currentIndex = Math.max(
            0,
            Math.min(index, cards.length - 1)
        );

        programmaticScroll = true;

        track.scrollTo({

            left: getPosition(currentIndex),

            behavior:
                smooth && !reducedMotion
                    ? "smooth"
                    : "auto"

        });

        updateUI();

        window.clearTimeout(scrollEndTimer);

        scrollEndTimer = window.setTimeout(() => {

            programmaticScroll = false;

        }, smooth ? 750 : 50);

    }


    /* ==========================================
       08 — BUTTON NAVIGATION
    ========================================== */

    prev?.addEventListener("click", () => {

        pauseAfterInteraction();

        goToSlide(currentIndex - 1);

    });


    next?.addEventListener("click", () => {

        pauseAfterInteraction();

        goToSlide(currentIndex + 1);

    });


    /* ==========================================
       09 — MANUAL HORIZONTAL SCROLL
    ========================================== */

    let scrollFrame = null;

    track.addEventListener("scroll", () => {

        if (programmaticScroll) return;

        if (scrollFrame !== null) return;

        scrollFrame = requestAnimationFrame(() => {

            let nearestIndex = 0;

            let smallestDistance = Infinity;

            cards.forEach((card, index) => {

                const distance = Math.abs(
                    getPosition(index) - track.scrollLeft
                );

                if (distance < smallestDistance) {

                    smallestDistance = distance;

                    nearestIndex = index;

                }

            });

            currentIndex = nearestIndex;

            updateUI();

            scrollFrame = null;

        });

    }, { passive: true });


    /* ==========================================
       10 — AUTOPLAY CONDITIONS
    ========================================== */

    function canAutoplay() {

        return (
            !reducedMotion &&
            sectionVisible &&
            pageVisible &&
            !hovered &&
            !focused &&
            !interacting &&
            !document.hidden
        );

    }


    function stopAutoplay() {

        if (autoplayTimer !== null) {

            clearInterval(autoplayTimer);

            autoplayTimer = null;

        }

    }


    function startAutoplay() {

        stopAutoplay();

        if (!canAutoplay()) return;

        autoplayTimer = setInterval(() => {

            if (!canAutoplay()) {

                stopAutoplay();

                return;

            }

            const nextIndex =
                currentIndex === cards.length - 1
                    ? 0
                    : currentIndex + 1;

            goToSlide(nextIndex);

        }, autoplayDelay);

    }


    function refreshAutoplay() {

        stopAutoplay();

        startAutoplay();

    }


    /* ==========================================
       11 — INTERACTION PAUSE
    ========================================== */

    function pauseAfterInteraction() {

        interacting = true;

        stopAutoplay();

        clearTimeout(resumeTimer);

        resumeTimer = setTimeout(() => {

            interacting = false;

            refreshAutoplay();

        }, 8000);

    }


    /* ==========================================
       12 — HOVER PAUSE
    ========================================== */

    section.addEventListener("pointerenter", event => {

        if (event.pointerType !== "mouse") return;

        hovered = true;

        stopAutoplay();

    });


    section.addEventListener("pointerleave", event => {

        if (event.pointerType !== "mouse") return;

        hovered = false;

        refreshAutoplay();

    });


    /* ==========================================
       13 — KEYBOARD ACCESSIBILITY
    ========================================== */

    section.addEventListener("focusin", () => {

        focused = true;

        stopAutoplay();

    });


    section.addEventListener("focusout", () => {

        requestAnimationFrame(() => {

            focused = section.contains(
                document.activeElement
            );

            refreshAutoplay();

        });

    });


    /* ==========================================
       14 — TOUCH / POINTER INTERACTION
    ========================================== */

    track.addEventListener("pointerdown", () => {

        interacting = true;

        stopAutoplay();

    });


    window.addEventListener("pointerup", () => {

        if (!interacting) return;

        clearTimeout(resumeTimer);

        resumeTimer = setTimeout(() => {

            interacting = false;

            refreshAutoplay();

        }, 8000);

    });


    /* ==========================================
       15 — TAB VISIBILITY
    ========================================== */

    document.addEventListener("visibilitychange", () => {

        pageVisible = !document.hidden;

        refreshAutoplay();

    });


    /* ==========================================
       16 — SECTION VISIBILITY
    ========================================== */

    const autoplayObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                sectionVisible = entry.isIntersecting;

                refreshAutoplay();

            });

        },
        {
            threshold: 0.4
        }
    );

    autoplayObserver.observe(section);


    /* ==========================================
       17 — RESPONSIVE RESIZE
    ========================================== */

    let resizeFrame = null;

    window.addEventListener("resize", () => {

        if (resizeFrame !== null) {

            cancelAnimationFrame(resizeFrame);

        }

        resizeFrame = requestAnimationFrame(() => {

            goToSlide(currentIndex, false);

            resizeFrame = null;

        });

    });


    /* ==========================================
       18 — INITIALIZE
    ========================================== */

    goToSlide(0, false);

    updateUI();

    console.log(
        "%c WORXURY — SERVICES V2 READY ",
        "background:#2457c5;color:white;padding:10px;font-weight:bold;"
    );

});
