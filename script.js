// Footer year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");

if (navToggle && mobileNav) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    mobileNav.classList.toggle("open");
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active");
      mobileNav.classList.remove("open");
    });
  });
}

// “Let’s connect” button scroll
const contactBtn = document.getElementById("contactBtn");
const contactSection = document.getElementById("contact");

if (contactBtn && contactSection) {
  contactBtn.addEventListener("click", () => {
    contactSection.scrollIntoView({ behavior: "smooth" });
  });
}

// Contact form demo
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! (Right now this is a demo form – you can connect it to Django later.)");
    contactForm.reset();
  });
}
