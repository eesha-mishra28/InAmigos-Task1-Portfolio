// Handle the mobile navigation menu.
const navToggle = document.getElementById("navToggle");
const primaryMenu = document.getElementById("primaryMenu");

navToggle.addEventListener("click", () => {
  const isOpen = primaryMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu after a link is selected on mobile.
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections smoothly when they enter the viewport.
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => observer.observe(element));

// Show a simple confirmation message for the contact form.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "Thanks for your message. This demo form is ready for backend integration.";
  contactForm.reset();
});

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();
