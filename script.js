const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a, button").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const serviceModal = document.querySelector(".service-modal");
const openServiceModalButtons = document.querySelectorAll("[data-open-service-modal]");
const closeServiceModalButtons = document.querySelectorAll("[data-close-service-modal]");

if (serviceModal) {
  const openServiceModal = () => {
    serviceModal.classList.add("is-open");
    serviceModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const firstInput = serviceModal.querySelector("input, select, textarea");

    if (firstInput instanceof HTMLElement) {
      window.setTimeout(() => firstInput.focus(), 120);
    }
  };

  const closeServiceModal = () => {
    serviceModal.classList.remove("is-open");
    serviceModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  openServiceModalButtons.forEach((button) => {
    button.addEventListener("click", openServiceModal);
  });

  closeServiceModalButtons.forEach((button) => {
    button.addEventListener("click", closeServiceModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && serviceModal.classList.contains("is-open")) {
      closeServiceModal();
    }
  });
}

const faqItems = Array.from(document.querySelectorAll(".faq-item"));

if (faqItems.length) {
  const setFaqState = (activeItem) => {
    faqItems.forEach((item) => {
      const button = item.querySelector(".faq-question");

      if (!button) {
        return;
      }

      const isActive = item === activeItem;
      item.classList.toggle("is-open", isActive);
      button.setAttribute("aria-expanded", String(isActive));
    });
  };

  const initiallyOpen =
    faqItems.find((item) => item.classList.contains("is-open")) || faqItems[0];

  setFaqState(initiallyOpen);

  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");

    if (!button) {
      return;
    }

    button.addEventListener("click", () => {
      const isCurrentlyOpen = item.classList.contains("is-open");

      if (isCurrentlyOpen) {
        return;
      }

      setFaqState(item);
    });
  });
}

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && reveals.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
    }
  );

  reveals.forEach((element) => observer.observe(element));
} else {
  reveals.forEach((element) => element.classList.add("is-visible"));
}

const cards = Array.from(document.querySelectorAll(".testimonial-card"));
const dotsContainer = document.querySelector("[data-dots]");

if (cards.length && dotsContainer) {
  let activeIndex = 0;

  const setActiveCard = (index) => {
    cards.forEach((card, cardIndex) => {
      card.classList.toggle("is-active", cardIndex === index);
    });

    dotsContainer.querySelectorAll("button").forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
    });
  };

  cards.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show service example ${index + 1}`);
    dot.addEventListener("click", () => {
      activeIndex = index;
      setActiveCard(activeIndex);
    });
    dotsContainer.appendChild(dot);
  });

  setActiveCard(activeIndex);

  if (window.matchMedia("(max-width: 840px)").matches) {
    window.setInterval(() => {
      activeIndex = (activeIndex + 1) % cards.length;
      setActiveCard(activeIndex);
    }, 4500);
  } else {
    cards.forEach((card) => card.classList.add("is-active"));
  }
}

const quoteForms = document.querySelectorAll(".quote-form");

quoteForms.forEach((quoteForm) => {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = quoteForm.querySelector('button[type="submit"]');

    if (!button) {
      return;
    }

    const formData = new FormData(quoteForm);
    const customerName = String(formData.get("name") || "").trim();
    const customerPhone = String(formData.get("phone") || "").trim();
    const serviceType = String(formData.get("service") || "").trim();
    const whatsappNumber = "971568163016";
    const whatsappMessage = [
      "*Service Request*",
      `Name: ${customerName || "Not provided"}`,
      `Phone: ${customerPhone || "Not provided"}`,
      `Service: ${serviceType || "Not provided"}`,
    ].join("\n");
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(whatsappMessage)}`;
    button.textContent = "Redirecting to WhatsApp...";
    button.disabled = true;
    window.setTimeout(() => {
      window.location.assign(whatsappUrl);
    }, 120);
  });
});
