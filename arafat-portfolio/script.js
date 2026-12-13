// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll("nav ul a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks?.classList.remove("active");
    });
});

// Automatically update footer year
const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Contact button interaction
const contactButton = document.querySelector("#contact-btn");

if (contactButton) {
    contactButton.addEventListener("click", function () {
        alert("Thank you for visiting my portfolio!");
    });
}