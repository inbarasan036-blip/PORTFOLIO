const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const currentPage = window.location.pathname.split("/").pop() || "index.html";
navItems.forEach((link) => {
  link.classList.toggle("active", link.getAttribute("href") === currentPage);
});

document.querySelectorAll(".progress span").forEach((bar) => {
  bar.style.width = `${bar.dataset.progress}%`;
});

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

function setError(fieldName, message) {
  const field = form.elements[fieldName];
  const error = form.querySelector(`[data-error="${fieldName}"]`);
  field.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));
  error.textContent = message;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const messageText = form.elements.message.value.trim();
  let isValid = true;

  if (!name) {
    setError("name", "Please enter your name.");
    isValid = false;
  } else {
    setError("name", "");
  }

  if (!email) {
    setError("email", "Please enter your email address.");
    isValid = false;
  } else if (!validateEmail(email)) {
    setError("email", "Please enter a valid email address.");
    isValid = false;
  } else {
    setError("email", "");
  }

  if (!messageText) {
    setError("message", "Please enter a message.");
    isValid = false;
  } else if (messageText.length < 10) {
    setError("message", "Your message should be at least 10 characters.");
    isValid = false;
  } else {
    setError("message", "");
  }

  if (isValid) {
    status.textContent = "Thanks! Your message is ready to send.";
    form.reset();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
