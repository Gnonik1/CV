"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initHeroSlider();
  initProgressBars();
  initProjectFilters();
  initTestimonials();
  initContactForm();
});

// Mobile menu
function initMobileMenu() {
  const siteHeader = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const menuLinks = document.querySelectorAll(".site-nav a, .cv-button");

  if (!siteHeader || !menuToggle) return;

  const closeMenu = () => {
    siteHeader.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = siteHeader.classList.toggle("menu-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeMenu();
  });
}

// Hero slider
function initHeroSlider() {
  const heroImage = document.querySelector("#hero-slider-image");

  if (!heroImage) return;

  const heroImages = [
    "src/assets/images/home-photo.jpg",
    "src/assets/images/home-photo2.jpeg",
    "src/assets/images/home-photo3.jpeg",
  ];

  let currentIndex = 0;

  heroImages.forEach((imagePath) => {
    const image = new Image();
    image.src = imagePath;
  });

  setInterval(() => {
    currentIndex = (currentIndex + 1) % heroImages.length;
    heroImage.src = heroImages[currentIndex];
  }, 5000);
}

// Progress bars
function initProgressBars() {
  const aboutSection = document.querySelector("#about");
  const progressBars = document.querySelectorAll(".progress-fill");

  if (!aboutSection || progressBars.length === 0) return;

  let hasAnimated = false;

  const fillProgressBars = () => {
    if (hasAnimated) return;

    progressBars.forEach((bar) => {
      const progress = Number(bar.dataset.progress);

      if (!Number.isFinite(progress)) return;

      const safeProgress = Math.min(Math.max(progress, 0), 100);
      bar.style.width = `${safeProgress}%`;
    });

    hasAnimated = true;
  };

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          fillProgressBars();
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.35,
    },
  );

  observer.observe(aboutSection);
}

// Project filters
function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterButtons.length === 0 || projectCards.length === 0) return;

  filterButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      button.classList.contains("active") ? "true" : "false",
    );

    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        filterButton.classList.remove("active");
        filterButton.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      projectCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow =
          selectedFilter === "all" || selectedFilter === cardCategory;

        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

// Testimonials
function initTestimonials() {
  const testimonialCards = document.querySelectorAll(".testimonials-card");
  const testimonialButtons = document.querySelectorAll(".testimonials-button");

  if (testimonialCards.length === 0 || testimonialButtons.length === 0) return;

  const showTestimonial = (slideIndex) => {
    testimonialCards.forEach((card) => {
      const isActive = card.dataset.slide === slideIndex;

      card.classList.toggle("active", isActive);
      card.setAttribute("aria-hidden", String(!isActive));
    });

    testimonialButtons.forEach((button) => {
      const isActive = button.dataset.slide === slideIndex;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  };

  testimonialButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      button.classList.contains("active") ? "true" : "false",
    );

    button.addEventListener("click", () => {
      showTestimonial(button.dataset.slide);
    });
  });

  const activeButton =
    document.querySelector(".testimonials-button.active") ||
    testimonialButtons[0];

  showTestimonial(activeButton.dataset.slide);
}

// Contact form
function initContactForm() {
  const contactForm = document.querySelector("#contact-form");
  const contactModal = document.querySelector("#contact-modal");
  const closeModalButton = document.querySelector("#close-modal");

  if (!contactForm || !contactModal) return;

  const submitButton = contactForm.querySelector(".contact-button");
  const defaultButtonText = submitButton ? submitButton.textContent : "";

  const openModal = () => {
    contactModal.classList.add("show");
    contactModal.setAttribute("aria-hidden", "false");
    closeModalButton?.focus();
  };

  const closeModal = () => {
    contactModal.classList.remove("show");
    contactModal.setAttribute("aria-hidden", "true");
  };

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    const formData = new FormData(contactForm);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      website: formData.get("website"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Form submission failed.");
      }

      contactForm.reset();
      openModal();
    } catch (error) {
      alert("Something went wrong. Please try again.");
      console.error(error);
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = defaultButtonText;
      }
    }
  });

  closeModalButton?.addEventListener("click", closeModal);

  contactModal.addEventListener("click", (event) => {
    if (event.target === contactModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}
