/* ==========================================================================
   Developer Portfolio — Graphite
   Minimal vanilla JavaScript interactions
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // ------------------------------------------------------------------------
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileLinks = document.querySelectorAll(".nav-mobile-link");

  function setMenuState(isOpen) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileNav.hidden = !isOpen;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isExpanded);
    });

    // Auto-close mobile drawer when any anchor link is clicked
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMenuState(false);
      });
    });

    // Close drawer on Escape key and return focus to toggle button
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
        menuToggle.focus();
      }
    });

    // Reset menu when resizing to tablet/desktop breakpoint
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const handleViewportChange = (event) => {
      if (event.matches) {
        setMenuState(false);
      }
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleViewportChange);
    } else {
      desktopQuery.addListener(handleViewportChange);
    }
  }

  // ------------------------------------------------------------------------
  // Smooth Anchor Scrolling (respects prefers-reduced-motion)
  // ------------------------------------------------------------------------
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      if (targetId === "#top") {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        });
        if (window.history && typeof window.history.pushState === "function") {
          window.history.pushState(null, "", targetId);
        }
        return;
      }

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();

      targetElement.scrollIntoView({
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        block: "start",
      });

      if (window.history && typeof window.history.pushState === "function") {
        window.history.pushState(null, "", targetId);
      }
    });
  });

  // ------------------------------------------------------------------------
  // Active Navigation Link Tracking
  // ------------------------------------------------------------------------
  const desktopNavLinks = document.querySelectorAll(".nav-desktop .nav-link");
  const observedSections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && desktopNavLinks.length && observedSections.length) {
    const navById = new Map();
    desktopNavLinks.forEach((link) => {
      const id = link.getAttribute("href")?.slice(1);
      if (id) navById.set(id, link);
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeLink = navById.get(entry.target.id);
          if (!activeLink) return;

          desktopNavLinks.forEach((link) => link.classList.remove("is-active"));
          activeLink.classList.add("is-active");
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  // ------------------------------------------------------------------------
  // Copy Email Helper
  // ------------------------------------------------------------------------
  const copyButton = document.querySelector(".copy-btn");
  const copyStatus = document.getElementById("copy-status");

  if (copyButton) {
    let resetTimer = null;

    copyButton.addEventListener("click", async () => {
      const targetId = copyButton.getAttribute("data-copy-target");
      const targetNode = targetId ? document.getElementById(targetId) : null;
      const value = targetNode ? targetNode.textContent.trim() : "";
      if (!value) return;

      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(value);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const tempInput = document.createElement("textarea");
        tempInput.value = value;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      if (copied) {
        copyButton.textContent = "Copied";
        copyButton.classList.add("is-copied");
        if (copyStatus) copyStatus.textContent = "Email address copied to clipboard.";
      } else {
        copyButton.textContent = "Copy failed";
        if (copyStatus) copyStatus.textContent = "Unable to copy email address.";
      }

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyButton.textContent = "Copy";
        copyButton.classList.remove("is-copied");
        if (copyStatus) copyStatus.textContent = "";
      }, 2000);
    });
  }

  // ------------------------------------------------------------------------
  // Footer Year
  // ------------------------------------------------------------------------
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
