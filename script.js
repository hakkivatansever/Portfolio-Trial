const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");
const header = document.querySelector(".header");
const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

function closeMenu() {
    if (!menuIcon || !navbar) return;
    navbar.classList.remove("active");
    menuIcon.classList.remove("bx-x");
    menuIcon.classList.add("bx-menu");
    menuIcon.setAttribute("aria-expanded", "false");
    menuIcon.setAttribute("aria-label", "Menüyü aç");
}

if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("active");
        menuIcon.classList.toggle("bx-x", isOpen);
        menuIcon.classList.toggle("bx-menu", !isOpen);
        menuIcon.setAttribute("aria-expanded", String(isOpen));
        menuIcon.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));
}

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 20);
    }
});