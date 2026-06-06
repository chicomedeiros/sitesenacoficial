document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const header = document.getElementById("main-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link, .logo");

  // --- Scroll Header Transformation ---
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll(); // Initial check

  // --- Mobile Drawer Toggle Menu ---
  const openMenu = () => {
    menuToggle.setAttribute("aria-expanded", "true");
    mobileMenu.classList.add("active");
    mobileMenu.setAttribute("aria-hidden", "false");
  };

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("active");
    mobileMenu.setAttribute("aria-hidden", "true");
  };

  const isMenuOpen = () => {
    return menuToggle.getAttribute("aria-expanded") === "true";
  };

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (isMenuOpen() && !header.contains(e.target)) {
      closeMenu();
    }
  });

  // Close menu on ESC key press
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMenuOpen()) {
      closeMenu();
      menuToggle.focus();
    }
  });

  // --- Smooth Section Scroll & Close Menu ---
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      // Only perform smooth scroll if the link is a hash link pointing to an anchor
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          closeMenu();

          // Calculate header offset for precise scrolling
          const headerHeight = header.offsetHeight;
          const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
          });

          // Move focus to target for screen readers
          targetElement.setAttribute("tabindex", "-1");
          targetElement.focus({ preventScroll: true });
        }
      }
    });
  });
});
