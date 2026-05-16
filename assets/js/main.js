/*
  CRESTWELL FACILITIES Website JS
  Replace these values before launching.
*/
const CRESTWELL_CONFIG = {
  phoneDisplay: "+44 0000 000000",
  phoneHref: "+440000000000",
  whatsappNumber: "440000000000",
  email: "hello@crestwellfacilities.com",
  googleReviewUrl: "https://g.page/r/REPLACE_WITH_GOOGLE_REVIEW_LINK/review",
  formEndpoint: "" // Example: Formspree, Netlify Forms, HubSpot, Zoho, Salesforce, or CRM webhook endpoint
};

(function () {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  function initPreloader() {
    const preloader = $(".preloader");
    if (!preloader) return;
    window.addEventListener("load", () => {
      setTimeout(() => preloader.classList.add("loaded"), 250);
    });
  }

  function applyConfig() {
    $$("[data-phone-display]").forEach((el) => (el.textContent = CRESTWELL_CONFIG.phoneDisplay));
    $$("[data-email-display]").forEach((el) => (el.textContent = CRESTWELL_CONFIG.email));
    $$("[data-phone-href]").forEach((el) => el.setAttribute("href", `tel:${CRESTWELL_CONFIG.phoneHref}`));
    $$("[data-email-href]").forEach((el) => el.setAttribute("href", `mailto:${CRESTWELL_CONFIG.email}`));
    $$("[data-whatsapp-href]").forEach((el) => {
      const message = encodeURIComponent("Hello Crestwell Facilities, I would like to request a cleaning quote. My service needed is:");
      el.setAttribute("href", `https://wa.me/${CRESTWELL_CONFIG.whatsappNumber}?text=${message}`);
    });
    $$("[data-google-review-href]").forEach((el) => el.setAttribute("href", CRESTWELL_CONFIG.googleReviewUrl));
    $$("[data-current-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  }

  function initActiveNav() {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    $$(".navbar-nav .nav-link, .dropdown-item").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (!href || href.startsWith("#")) return;
      const linkPath = href.split("/").pop() || "index.html";
      if (linkPath === currentPath) link.classList.add("active");
    });
  }

  function initNavbarScroll() {
    const nav = $("#mainNavbar");
    if (!nav) return;
    const update = () => nav.classList.toggle("scrolled", window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initRevealAnimations() {
    const elements = $$(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((el) => observer.observe(el));
  }

  function initBackToTop() {
    const button = $(".back-to-top");
    if (!button) return;
    window.addEventListener("scroll", () => {
      button.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
  }

  function initForms() {
    $$(".quote-form").forEach((form) => {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = form.querySelector("button[type='submit']");
        const originalText = button ? button.textContent : "";
        if (button) {
          button.disabled = true;
          button.textContent = "Sending...";
        }

        const data = Object.fromEntries(new FormData(form).entries());
        data.sourcePage = window.location.pathname;
        data.createdAt = new Date().toISOString();

        try {
          if (CRESTWELL_CONFIG.formEndpoint) {
            const response = await fetch(CRESTWELL_CONFIG.formEndpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data)
            });
            if (!response.ok) throw new Error("Form endpoint error");
          }

          form.reset();
          showToast("Thank you. Your quote request has been received.");
        } catch (error) {
          showToast("The form could not be sent. Please call or WhatsApp us directly.", true);
        } finally {
          if (button) {
            button.disabled = false;
            button.textContent = originalText;
          }
        }
      });
    });
  }

  function showToast(message, isError = false) {
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.style.position = "fixed";
    toast.style.left = "50%";
    toast.style.bottom = "92px";
    toast.style.transform = "translateX(-50%)";
    toast.style.background = isError ? "#b42318" : "#001b4d";
    toast.style.color = "#fff";
    toast.style.padding = "14px 18px";
    toast.style.borderRadius = "999px";
    toast.style.zIndex = "9998";
    toast.style.boxShadow = "0 18px 40px rgba(0,0,0,.18)";
    toast.style.fontWeight = "800";
    toast.style.maxWidth = "92vw";
    toast.style.textAlign = "center";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4200);
  }

  function closeMobileMenuOnClick() {
    const navCollapse = $("#mainNav");
    if (!navCollapse) return;
    $$(".navbar-nav a").forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapse.classList.contains("show") && window.bootstrap) {
          bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });
  }

  initPreloader();
  applyConfig();
  initActiveNav();
  initNavbarScroll();
  initRevealAnimations();
  initBackToTop();
  initForms();
  closeMobileMenuOnClick();
})();
