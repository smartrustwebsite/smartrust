/**
 * Template Name: FlexStart
 * Template URL: https://bootstrapmade.com/flexstart-bootstrap-startup-template/
 * Updated: Nov 01 2024 with Bootstrap v5.3.3
 * Author: BootstrapMade.com
 * License: https://bootstrapmade.com/license/
 */

(function () {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector("body");
    const selectHeader = document.querySelector("#header");
    if (!selectHeader.classList.contains("scroll-up-sticky") && !selectHeader.classList.contains("sticky-top") && !selectHeader.classList.contains("fixed-top")) return;
    window.scrollY > 100 ? selectBody.classList.add("scrolled") : selectBody.classList.remove("scrolled");
  }

  document.addEventListener("scroll", toggleScrolled);
  window.addEventListener("load", toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");

  function mobileNavToogle() {
    const body = document.querySelector("body");
    const isActive = body.classList.toggle("mobile-nav-active");
    const icon = mobileNavToggleBtn.querySelector("i") || mobileNavToggleBtn;
    icon.classList.toggle("bi-list", !isActive);
    icon.classList.toggle("bi-x", isActive);
    mobileNavToggleBtn.setAttribute("aria-expanded", String(isActive));
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener("click", mobileNavToogle);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.querySelector(".mobile-nav-active")) {
        mobileNavToogle();
        mobileNavToggleBtn.focus();
      }
    });
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll("#navmenu a").forEach((navmenu) => {
    navmenu.addEventListener("click", () => {
      if (document.querySelector(".mobile-nav-active")) {
        mobileNavToogle();
      }
    });
  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll(".navmenu .toggle-dropdown").forEach((navmenu) => {
    navmenu.addEventListener("click", function (e) {
      e.preventDefault();
      this.parentNode.classList.toggle("active");
      this.parentNode.nextElementSibling.classList.toggle("dropdown-active");
      e.stopImmediatePropagation();
    });
  });

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector(".scroll-top");

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add("active") : scrollTop.classList.remove("active");
    }
  }
  scrollTop.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  window.addEventListener("load", toggleScrollTop);
  document.addEventListener("scroll", toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function aosInit() {
    AOS.init({
      duration: 600,
      easing: "ease-in-out",
      once: true,
      mirror: false,
      disable: prefersReducedMotion,
    });
  }
  window.addEventListener("load", aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: ".glightbox",
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll(".faq-item .faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const faqItem = trigger.closest(".faq-item");
      const isExpanded = faqItem.classList.toggle("faq-active");
      trigger.setAttribute("aria-expanded", String(isExpanded));
    });
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll(".isotope-layout").forEach(function (isotopeItem) {
    let layout = isotopeItem.getAttribute("data-layout") ?? "masonry";
    let filter = isotopeItem.getAttribute("data-default-filter") ?? "*";
    let sort = isotopeItem.getAttribute("data-sort") ?? "original-order";

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector(".isotope-container"), function () {
      initIsotope = new Isotope(isotopeItem.querySelector(".isotope-container"), {
        itemSelector: ".isotope-item",
        layoutMode: layout,
        filter: filter,
        sortBy: sort,
      });
    });

    isotopeItem.querySelectorAll(".isotope-filters li").forEach(function (filters) {
      filters.addEventListener(
        "click",
        function () {
          isotopeItem.querySelector(".isotope-filters .filter-active").classList.remove("filter-active");
          this.classList.add("filter-active");
          initIsotope.arrange({
            filter: this.getAttribute("data-filter"),
          });
          if (typeof aosInit === "function") {
            aosInit();
          }
        },
        false
      );
    });
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
      let config = JSON.parse(swiperElement.querySelector(".swiper-config").innerHTML.trim());
      if (prefersReducedMotion && config.autoplay) {
        config.autoplay = false;
      }

      const swiperInstance = new Swiper(swiperElement, config);
      const toggleBtn = swiperElement.parentElement.querySelector(".carousel-toggle-btn");
      if (toggleBtn && swiperInstance.autoplay) {
        let isPaused = prefersReducedMotion;
        const syncToggleLabel = () => {
          const icon = toggleBtn.querySelector("i");
          const label = toggleBtn.querySelector("span");
          toggleBtn.setAttribute("aria-pressed", String(isPaused));
          if (icon) {
            icon.className = isPaused ? "bi bi-play-fill" : "bi bi-pause-fill";
          }
          if (label) {
            label.textContent = isPaused ? "Resume" : "Pause";
          }
        };
        syncToggleLabel();
        toggleBtn.addEventListener("click", () => {
          isPaused = !isPaused;
          if (isPaused) {
            swiperInstance.autoplay.stop();
          } else {
            swiperInstance.autoplay.start();
          }
          syncToggleLabel();
        });
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener("load", function (e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: "smooth",
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll(".navmenu a");

  function navmenuScrollspy() {
    navmenulinks.forEach((navmenulink) => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= section.offsetTop + section.offsetHeight) {
        document.querySelectorAll(".navmenu a.active").forEach((link) => link.classList.remove("active"));
        navmenulink.classList.add("active");
      } else {
        navmenulink.classList.remove("active");
      }
    });
  }
  window.addEventListener("load", navmenuScrollspy);
  document.addEventListener("scroll", navmenuScrollspy);

  /**
   * WhatsApp form submission
   */
  const whatsappForm = document.querySelector("#whatsapp-form");
  if (whatsappForm) {
    whatsappForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const statusEl = this.querySelector("#whatsapp-form-status");
      const name = this.querySelector('input[name="name"]').value.trim();
      const email = this.querySelector('input[name="email"]').value.trim();
      const subject = this.querySelector('input[name="subject"]').value.trim();
      const message = this.querySelector('textarea[name="message"]').value.trim();

      if (!name || !message) {
        if (statusEl) {
          statusEl.textContent = "Please fill in your name and message before sending.";
          statusEl.className = "form-feedback is-error";
        }
        return;
      }

      const whatsappNumber = "6282210886200";
      const lines = [`Name: ${name}`];
      if (email) lines.push(`Email: ${email}`);
      if (subject) lines.push(`Subject: ${subject}`);
      lines.push("", message);

      const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(lines.join("\n"))}`;
      if (statusEl) {
        statusEl.textContent = "Opening WhatsApp with your message...";
        statusEl.className = "form-feedback is-success";
      }
      window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
  }
})();
