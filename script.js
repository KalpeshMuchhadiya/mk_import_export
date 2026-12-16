// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Highlight the current page in the menu
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// Product filter (Products page)
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    productCards.forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// Contact form check (Contact page)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const setError = (id, message) => {
    document.getElementById(id + "Error").textContent = message;
  };

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    setError("fullName", name.length < 2 ? "Please enter your name." : "");
    if (name.length < 2) valid = false;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setError("email", emailOk ? "" : "Please enter a valid email address.");
    if (!emailOk) valid = false;

    setError("service", service ? "" : "Please choose a service.");
    if (!service) valid = false;

    setError("message", message.length < 10 ? "Please write at least 10 characters." : "");
    if (message.length < 10) valid = false;

    if (valid) {
      const success = document.getElementById("formMessage");
      success.textContent = "Thank you, " + name + "! Your request has been received. Our team will contact you within 24 hours.";
      success.className = "form-message success";
      contactForm.reset();
    }
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();