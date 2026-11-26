
/* =========================================
   WORXURY — CINEMATIC SCROLL ENGINE
   HERO → SERVICES
========================================= */

(() => {

    function initWorxuryScroll() {

        if (!window.gsap || !window.ScrollTrigger) {
            console.warn("WORXURY: GSAP failed to load.");
            return;
        }

        gsap.registerPlugin(ScrollTrigger);

        const hero = document.querySelector(".hero");
        const heroBackground =
            document.querySelector(".hero-background");

        const heroContent =
            document.querySelector(".hero-content");

        const services =
            document.querySelector(".services-section");

        if (!hero || !services) return;

        const mm = gsap.matchMedia();


        /* =====================================
           DESKTOP — CINEMATIC TRANSITIONS
        ===================================== */

        mm.add(
            "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
            () => {

                // HERO BACKGROUND PARALLAX

                if (heroBackground) {

                    gsap.to(heroBackground, {

                        scale: 1.20,
                        yPercent: 12,

                        ease: "none",

                        scrollTrigger: {

                            trigger: hero,

                            start: "top top",
                            end: "bottom top",

                            scrub: 1.2

                        }

                    });

                }


                // HERO TEXT EXIT

                if (heroContent) {

                    gsap.to(heroContent, {

                        y: -100,
                        autoAlpha: 0,
                        filter: "blur(9px)",

                        ease: "none",

                        scrollTrigger: {

                            trigger: hero,

                            start: "top top",
                            end: "bottom 30%",

                            scrub: 1

                        }

                    });

                }


                // HERO OVERLAY INTENSIFIES

                const heroOverlay =
                    document.querySelector(".hero-overlay");

                if (heroOverlay) {

                    gsap.to(heroOverlay, {

                        opacity: 0.9,

                        ease: "none",

                        scrollTrigger: {

                            trigger: hero,

                            start: "top top",
                            end: "bottom top",

                            scrub: 1

                        }

                    });

                }


                // SERVICES SECTION — ARCHITECTURAL REVEAL

                gsap.fromTo(
                    services,

                    {

                        clipPath:
                            "inset(9% 4% 0% 4% round 38px)",

                        y: 65

                    },

                    {

                        clipPath:
                            "inset(0% 0% 0% 0% round 0px)",

                        y: 0,

                        ease: "none",

                        scrollTrigger: {

                            trigger: services,

                            start: "top 95%",
                            end: "top 35%",

                            scrub: 1.2,

                            invalidateOnRefresh: true

                        }

                    }

                );


                // SERVICES CONTENT REVEAL

                const servicesTimeline = gsap.timeline({

                    scrollTrigger: {

                        trigger: services,

                        start: "top 78%",
                        end: "top 25%",

                        scrub: 1

                    }

                });


                servicesTimeline

                    .fromTo(

                        ".services-heading",

                        {

                            y: 75,
                            autoAlpha: 0,
                            filter: "blur(8px)"

                        },

                        {

                            y: 0,
                            autoAlpha: 1,
                            filter: "blur(0px)",

                            ease: "none"

                        }

                    )

                    .fromTo(

                        ".services-carousel",

                        {

                            y: 85,
                            autoAlpha: 0

                        },

                        {

                            y: 0,
                            autoAlpha: 1,

                            ease: "none"

                        },

                        0.12

                    )

                    .fromTo(

                        ".services-controls",

                        {

                            y: 35,
                            autoAlpha: 0

                        },

                        {

                            y: 0,
                            autoAlpha: 1,

                            ease: "none"

                        },

                        0.3

                    );


            }
        );


        /* =====================================
           MOBILE — LIGHTER ANIMATIONS
        ===================================== */

        mm.add(
            "(max-width: 760px) and (prefers-reduced-motion: no-preference)",
            () => {

                if (heroBackground) {

                    gsap.to(heroBackground, {

                        scale: 1.09,
                        yPercent: 5,

                        ease: "none",

                        scrollTrigger: {

                            trigger: hero,

                            start: "top top",
                            end: "bottom top",

                            scrub: 0.8

                        }

                    });

                }


                if (heroContent) {

                    gsap.to(heroContent, {

                        y: -35,
                        autoAlpha: 0,

                        ease: "none",

                        scrollTrigger: {

                            trigger: hero,

                            start: "top top",
                            end: "bottom 25%",

                            scrub: 0.8

                        }

                    });

                }


                gsap.fromTo(

                    ".services-heading",

                    {

                        y: 40,
                        autoAlpha: 0

                    },

                    {

                        y: 0,
                        autoAlpha: 1,

                        ease: "none",

                        scrollTrigger: {

                            trigger: services,

                            start: "top 85%",
                            end: "top 45%",

                            scrub: 0.8

                        }

                    }

                );

                gsap.fromTo(

                    ".services-carousel",

                    {

                        y: 45,
                        autoAlpha: 0

                    },

                    {

                        y: 0,
                        autoAlpha: 1,

                        ease: "none",

                        scrollTrigger: {

                            trigger: services,

                            start: "top 70%",
                            end: "top 30%",

                            scrub: 0.8

                        }

                    }

                );

            }
        );


        // Refresh positions after everything loads.

        window.addEventListener("load", () => {

            ScrollTrigger.refresh();

        });

        console.log("WORXURY: Cinematic scroll engine initialized.");

    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initWorxuryScroll
        );

    } else {

        initWorxuryScroll();

    }

})();
