// ========================================
// LOAD SHARED HEADER AND FOOTER
// ========================================

async function loadComponent(containerId, filePath) {
    
    // Find where the component should be inserted
    const container = document.getElementById(containerId);

    // Stop if the container does not exist
    if (!container) {
        console.error(`Container ${containerId} was not found.`);
        return;

    }

    try {

        // Fetch the HTML file
        const response = await fetch(filePath);

        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`Failed to load ${filePath}`);
        }

        // Insert the HTML into the page
        container.innerHTML = await response.text();
    } catch (error) {
        console.error("Component loading error:", error)
    }
}


// ========================================
// SET ACTIVE CLASS
// ========================================

function setActiveNavigation() {

    // Get all navigation links
    const navLinks = document.querySelectorAll(".nav-links a")

    // Get the current page name
    const currentPage = window.location.pathname;

    // Check each navigation link
    navLinks.forEach((link) => {

        // Get the link's destination
        const linkPage = new URL(link.href).pathname;

        // Compare the current page with the link destination
        if (currentPage === linkPage) {
            
            link.classList.add("active");

        } else {

            link.classList.remove("active");
        }

    });
}


// ========================================
// MOBILE NAVIGATION DRAWER
// ========================================

function setupMobileNavigation() {

    // Get the navigation elements
    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");
    const menuClose = document.querySelector(".menu-close");
    const menuOverlay = document.querySelector(".mobile-menu-overlay");

    // Check that all elements exist
    if (!menuToggle || !mobileMenu || !menuClose || !menuOverlay) {
        return;
    }

    // Function to open the menu
    function openMenu() {

        mobileMenu.classList.add("is-open");
        menuOverlay.classList.add("is-visible");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        document.body.classList.add("menu-open");
    }

    // Function to close the menu
    function closeMenu() {

        mobileMenu.classList.remove("is-open");
        menuOverlay.classList.remove("is-visible");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        document.body.classList.remove("menu-open");
    }

    // Open menu when hamburger is clicked
    menuToggle.addEventListener("click", openMenu);

    // Close menu when X button is clicked
    menuClose.addEventListener("click", closeMenu);

    // Close menu when overlay is clicked
    menuOverlay.addEventListener("click", closeMenu);

    // Close menu when Escape key is pressed
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // Close menu when a navigation link is clicked
    mobileMenu.querySelectorAll(".nav-links a").forEach((link) => {

        link.addEventListener("click", closeMenu);

    });

}



// ========================================
// LOAD HEADER AND FOOTER
// ========================================

const headerPath = new URL("../../html/shared/header.html", import.meta.url);

const footerPath = new URL("../../html/shared/footer.html", import.meta.url);

// Load the header 
await loadComponent("main-header", headerPath);
// Load the footer
await loadComponent("main-footer", footerPath);

// Set the active navigation link
setActiveNavigation();

// Set the moblie navigation
setupMobileNavigation();