document.addEventListener("DOMContentLoaded", () => {

    const header = document.querySelector(".site-header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu a");
    const revealElements = document.querySelectorAll(".reveal");
    const year = document.getElementById("year");


    /* =========================
       AÑO DEL FOOTER
    ========================== */

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* =========================
       MENÚ MÓVIL
    ========================== */

    const closeMenu = () => {

        navMenu.classList.remove("open");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Abrir menú"
        );

        document.body.classList.remove("menu-open");
    };


    menuToggle.addEventListener("click", () => {

        const isOpen =
            navMenu.classList.toggle("open");

        menuToggle.classList.toggle(
            "active",
            isOpen
        );

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Cerrar menú"
                : "Abrir menú"
        );

        document.body.classList.toggle(
            "menu-open",
            isOpen
        );
    });


    navLinks.forEach(link => {

        link.addEventListener(
            "click",
            closeMenu
        );

    });


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                navMenu.classList.contains("open")
            ) {
                closeMenu();
            }

        }
    );


    window.addEventListener(
        "resize",
        () => {

            if (window.innerWidth > 700) {
                closeMenu();
            }

        }
    );


    /* =========================
       HEADER AL HACER SCROLL
    ========================== */

    const updateHeader = () => {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 20
        );

    };


    updateHeader();

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );


    /* =========================
       REVEAL ON SCROLL
    ========================== */

    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                (entries, obs) => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "is-visible"
                            );

                            obs.unobserve(
                                entry.target
                            );
                        }

                    });

                },
                {
                    threshold: 0.12,

                    rootMargin:
                        "0px 0px -40px 0px"
                }
            );


        revealElements.forEach(
            element =>
                observer.observe(element)
        );

    } else {

        revealElements.forEach(
            element =>
                element.classList.add(
                    "is-visible"
                )
        );

    }

});