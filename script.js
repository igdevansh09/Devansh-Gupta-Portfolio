function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

/* === NEW THEME TOGGLE SCRIPT === */

// Get all elements
const themeToggleDesktop = document.getElementById("theme-toggle-desktop");
const themeToggleHamburger = document.getElementById("theme-toggle-hamburger");
const body = document.body;
// Replaced emojis with Font Awesome <i> tags
const moonIcon = '<i class="fas fa-moon"></i>';
const sunIcon = '<i class="fas fa-sun"></i>';

/**
 * Applies the given theme ('dark' or 'light') to the document.
 * Updates body class, button icons, and local storage.
 */
function applyTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark-mode");
    // Switched to .innerHTML to render Font Awesome icons
    if (themeToggleDesktop) themeToggleDesktop.innerHTML = moonIcon;
    if (themeToggleHamburger) themeToggleHamburger.innerHTML = moonIcon;
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.remove("dark-mode");
    // Switched to .innerHTML to render Font Awesome icons
    if (themeToggleDesktop) themeToggleDesktop.innerHTML = sunIcon;
    if (themeToggleHamburger) themeToggleHamburger.innerHTML = sunIcon;
    localStorage.setItem("theme", "light");
  }
}

/**
 * Toggles the theme between light and dark.
 */
function toggleTheme() {
  // Check if body *currently* has dark-mode
  if (body.classList.contains("dark-mode")) {
    applyTheme("light");
  } else {
    applyTheme("dark");
  }
}

// Add event listeners to both buttons
if (themeToggleDesktop) {
  themeToggleDesktop.addEventListener("click", toggleTheme);
}
if (themeToggleHamburger) {
  themeToggleHamburger.addEventListener("click", () => {
    toggleTheme();
    // We also want to close the hamburger menu if it's open
    if (document.querySelector(".menu-links.open")) {
      toggleMenu();
    }
  });
}

// Apply saved theme on initial page load
(function () {
  const savedTheme = localStorage.getItem("theme");

  // Set default to 'dark' unless 'light' is explicitly saved.
  if (savedTheme === "light") {
    applyTheme("light");
  } else {
    applyTheme("dark");
  }

  // NOTE: System preference check has been removed to enforce a default-to-dark policy.
  // The user can still toggle it to light mode and their preference will be remembered.
})();

/* === NEW 3D PROFILE PIC HOVER EFFECT === */

const profilePicContainer = document.querySelector(
  "#profile .section__pic-container"
);
const profilePic = document.querySelector(
  "#profile .section__pic-container img"
);

if (profilePicContainer && profilePic) {
  const maxRotate = 15; // Max rotation in degrees

  profilePicContainer.addEventListener("mousemove", (e) => {
    const rect = profilePicContainer.getBoundingClientRect();
    const x = e.clientX - rect.left; // Mouse X position within element
    const y = e.clientY - rect.top; // Mouse Y position within element

    const width = rect.width;
    const height = rect.height;

    // Calculate rotation values from -maxRotate to +maxRotate
    // (x / width) gives a value from 0 to 1. (0.5 - ...) centers it.
    const rotateY = maxRotate * (0.5 - x / width);
    const rotateX = maxRotate * (y / height - 0.5);

    // Apply the 3D transform
    profilePic.style.transform = `scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  profilePicContainer.addEventListener("mouseleave", () => {
    // Reset transform when mouse leaves
    profilePic.style.transform = "scale(1) rotateX(0deg) rotateY(0deg)";
  });
}
