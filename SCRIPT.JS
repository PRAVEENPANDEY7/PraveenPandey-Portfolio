// ==========================================================================
// PRAVEEN PANDEY PORTFOLIO — INTERACTIVE SCRIPTS (v2)
// ==========================================================================

const ROLES = [
    "Software Engineer · Backend & Full-Stack",
    "Java (Spring Boot) · Node.js · TypeScript",
    "PostgreSQL & Redis Performance Tuning"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function runTypingEffect() {
    const target = document.getElementById("typed-text");
    if (!target) return;

    const currentRole = ROLES[roleIndex];

    if (!isDeleting) {
        target.textContent = currentRole.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(runTypingEffect, 1800);
            return;
        }
        setTimeout(runTypingEffect, 55);
    } else {
        target.textContent = currentRole.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % ROLES.length;
            setTimeout(runTypingEffect, 350);
            return;
        }
        setTimeout(runTypingEffect, 30);
    }
}

function initMobileNav() {
    const toggleBtn = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    if (!toggleBtn || !navLinks) return;

    toggleBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            toggleBtn.setAttribute("aria-expanded", "false");
        });
    });
}

function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            projectCards.forEach((card) => {
                const category = card.dataset.category;
                if (filter === "all" || category === filter) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });
}

function initActiveNavOnScroll() {
    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links a[href^='#']");
    if (!sections.length || !navItems.length) return;

    const updateActive = () => {
        const scrollPos = window.scrollY + 140;
        let currentId = "about";

        sections.forEach((sec) => {
            if (scrollPos >= sec.offsetTop) {
                currentId = sec.id;
            }
        });

        navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
    };

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
}

function initParticles() {
    if (typeof particlesJS !== "function") return;
    particlesJS("particles-js", {
        particles: {
            number: { value: 45, density: { enable: true, value_area: 900 } },
            color: { value: "#4da6ff" },
            shape: { type: "circle" },
            opacity: { value: 0.25 },
            size: { value: 2.5 },
            line_linked: {
                enable: true,
                distance: 130,
                color: "#4da6ff",
                opacity: 0.16,
                width: 1
            },
            move: { enable: true, speed: 0.9 }
        },
        interactivity: {
            events: {
                onhover: { enable: true, mode: "grab" }
            }
        },
        retina_detect: true
    });
}

document.addEventListener("DOMContentLoaded", () => {
    runTypingEffect();
    initMobileNav();
    initProjectFilters();
    initActiveNavOnScroll();
    initParticles();
});
