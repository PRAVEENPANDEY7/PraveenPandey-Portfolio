// Mobile menu toggle and active section highlight

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", String(isOpen));
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const sections = document.querySelectorAll("section[id], footer[id]");
    const navLinks = document.querySelectorAll(".site-nav a[href^='#']");

    if (sections.length && navLinks.length) {
        const setActiveLink = () => {
            const scrollPos = window.scrollY + 110;
            let activeId = "";

            sections.forEach((section) => {
                if (scrollPos >= section.offsetTop) {
                    activeId = section.id;
                }
            });

            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
            });
        };

        window.addEventListener("scroll", setActiveLink, { passive: true });
        setActiveLink();
    }
});
