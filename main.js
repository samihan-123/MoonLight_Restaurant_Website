// ===============================
// MOBILE NAV TOGGLE
// ===============================
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
});

// Close mobile nav when a link is clicked
document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});

// ===============================
// SMOOTH SCROLL FOR ANCHORS
// ===============================
document.querySelectorAll(".nav a").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// ===============================
// ABOUT SECTION SCROLL ANIMATION
// ===============================
const aboutSection = document.querySelector(".about-section");

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            aboutSection.classList.add("show");
        }
    });
}, { threshold: 0.2 });

aboutObserver.observe(aboutSection);

// ===============================
// DARK MODE TOGGLE
// ===============================
const darkToggleBtn = document.querySelector(".dark-toggle");

// Toggle dark mode on click
darkToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Save user preference
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.removeItem("theme");
    }
});

// Apply saved theme on page load
window.addEventListener("load", () => {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
});

// ===============================
// SCROLL TO TOP BUTTON
// ===============================
const scrollTopBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add("visible");
    } else {
        scrollTopBtn.classList.remove("visible");
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
