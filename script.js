// ========== MOBILE MENU ==========
const menuToggle = document.getElementById("menuToggle");
const navLinks   = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.addEventListener("click", (e) => {
  if (e.target instanceof HTMLAnchorElement) {
    navLinks.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }
});

// ========== SCROLL REVEAL ==========
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = [...entry.target.parentElement.querySelectorAll(".reveal")];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add("visible"), idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

revealEls.forEach((el) => revealObserver.observe(el));

// ========== CERTIFICATES TOGGLE ==========
const certToggleBtn = document.getElementById("certToggleBtn");
const certExtra     = document.getElementById("certExtra");

if (certToggleBtn && certExtra) {
  certToggleBtn.addEventListener("click", () => {
    const isOpen = certExtra.classList.toggle("is-open");
    certToggleBtn.setAttribute("aria-expanded", String(isOpen));
    certExtra.setAttribute("aria-hidden", String(!isOpen));

    // Update button text (first text node)
    const textNode = [...certToggleBtn.childNodes].find(n => n.nodeType === 3);
    if (textNode) {
      textNode.textContent = isOpen ? "Show Less " : "View All Certifications ";
    }
  });
}

// ========== CONTACT FORM ==========
const form      = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formNote  = document.getElementById("formNote");

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name    = form.name.value.trim();
  const email   = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !subject || !message) {
    formNote.style.color = "#f87171";
    formNote.textContent = "Please fill in all fields.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formNote.style.color = "#f87171";
    formNote.textContent = "Please enter a valid email address.";
    return;
  }

  const mailtoHref =
    `mailto:harshamacha422@gmail.com` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

  window.location.href = mailtoHref;

  submitBtn.textContent = "Message Sent ✓";
  submitBtn.disabled = true;
  formNote.style.color = "#10b981";
  formNote.textContent = "Your email client will open. Thank you!";

  setTimeout(() => {
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
    formNote.textContent = "";
  }, 4000);
});
