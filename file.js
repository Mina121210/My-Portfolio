const body = document.body;
const toggleButton = document.getElementById("toggleBtn");
const toggleText = document.getElementById("toggleText");
const menuButton = document.getElementById("menu");
const navigationLinks = document.getElementById("links");
const navbar = document.getElementById("navbar");
const scrollTopButton = document.getElementById("scrollTopBtn");
const typingElement = document.getElementById("typing");
const contactForm = document.getElementById("contact-form");

function updateThemeButton() {
    const isDarkMode = body.classList.contains("dark");

    toggleText.textContent = isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
    toggleButton.setAttribute("aria-pressed", String(isDarkMode));
    toggleButton.setAttribute(
        "aria-label",
        isDarkMode ? "Switch to light mode" : "Switch to dark mode"
    );
}

function toggleTheme() {
    body.classList.toggle("dark");
    updateThemeButton();
}

toggleButton.addEventListener("click", toggleTheme);

function toggleNavigationMenu() {
    const isMenuOpen = navigationLinks.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", String(isMenuOpen));
    menuButton.setAttribute(
        "aria-label",
        isMenuOpen ? "Close navigation menu" : "Open navigation menu"
    );
}

menuButton.addEventListener("click", toggleNavigationMenu);

navigationLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navigationLinks.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
    });
});

const typingTexts = ["Frontend Developer", "React Developer"];
let currentTextIndex = 0;
let currentCharacterIndex = 0;
let isDeletingText = false;

function typeText() {
    const currentText = typingTexts[currentTextIndex];

    if (isDeletingText === false) {
        currentCharacterIndex += 1;
        typingElement.textContent = currentText.substring(0, currentCharacterIndex);

        if (currentCharacterIndex === currentText.length) {
            isDeletingText = true;
            window.setTimeout(typeText, 1200);
            return;
        }
    } else {
        currentCharacterIndex -= 1;
        typingElement.textContent = currentText.substring(0, currentCharacterIndex);

        if (currentCharacterIndex === 0) {
            isDeletingText = false;
            currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
        }
    }

    const typingDelay = isDeletingText ? 50 : 100;
    window.setTimeout(typeText, typingDelay);
}

window.setTimeout(typeText, 800);

function updateNavbarOnScroll() {
    if (window.scrollY > 100) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

function updateScrollTopButton() {
    scrollTopButton.style.display = window.scrollY > 400 ? "flex" : "none";
}

function handleScroll() {
    updateNavbarOnScroll();
    updateScrollTopButton();
}

window.addEventListener("scroll", handleScroll, { passive: true });

scrollTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

function showObservedElement(entries, observer) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}

function observePageElements() {
    if (!("IntersectionObserver" in window)) {
        document.querySelectorAll(
            ".about-text, .about-image, .section-title, .skill-card, .service-box, .card, .contact-form, .social-box"
        ).forEach(function (element) {
            element.classList.add("visible");
        });

        return;
    }

    const pageObserver = new IntersectionObserver(showObservedElement, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    const elementsToObserve = document.querySelectorAll(
        ".about-text, .about-image, .section-title, .skill-card, .service-box, .card, .contact-form, .social-box"
    );

    elementsToObserve.forEach(function (element) {
        pageObserver.observe(element);
    });
}

function handleContactFormSubmit(event) {
    event.preventDefault();

    window.alert("✅ Message sent successfully! (Demo)");
    contactForm.reset();
}

contactForm.addEventListener("submit", handleContactFormSubmit);

function initializePage() {
    updateThemeButton();
    updateNavbarOnScroll();
    updateScrollTopButton();
    observePageElements();
}

window.addEventListener("load", initializePage);
