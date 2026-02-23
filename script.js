/* global emailjs */

// Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");


// ===== AUTO DARK MODE BASED ON TIME =====

function applyAutoTheme() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();

  const currentTime = hours * 60 + minutes;
  const eveningTime = 17 * 60 + 30;  // 5:30 PM
  const morningTime = 5 * 60 + 30;   // 5:30 AM

  // If time >= 5:30 PM OR time < 5:30 AM → Dark mode
  if (currentTime >= eveningTime || currentTime < morningTime) {
    document.body.classList.add("dark");
    document.getElementById("theme-toggle").checked = true;
  } else {
    document.body.classList.remove("dark");
    document.getElementById("theme-toggle").checked = false;
  }
}

applyAutoTheme();

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});


const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

sections.forEach(section => {
  observer.observe(section);
});

// ================= UNIVERSAL SLIDER =================
document.querySelectorAll(".slider").forEach(slider => {

  const slides = slider.querySelectorAll(".slide");
  const nextBtn = slider.querySelector(".next");
  const prevBtn = slider.querySelector(".prev");

  let current = 0;
  let autoSlide;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  }

  function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 3000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  nextBtn.addEventListener("click", () => {
    nextSlide();
    resetAutoSlide();
  });

  prevBtn.addEventListener("click", () => {
    prevSlide();
    resetAutoSlide();
  });

  startAutoSlide();

});

// ================= EMAILJS REAL MAIL =================

// Initialize EmailJS
(function(){
  emailjs.init("hDsUAIwijrxQvzTRN"); // 🔥 Replace with your Public Key
})();

const form = document.getElementById("contact-form");
const statusDiv = document.getElementById("form-status");
const sendBtn = document.getElementById("sendBtn");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  let isValid = true;

  // Clear old errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  statusDiv.textContent = "";
  statusDiv.className = "";

  // Validation
  if (name.value.trim() === "") {
    name.nextElementSibling.textContent = "Name is required";
    isValid = false;
  }

  if (email.value.trim() === "") {
    email.nextElementSibling.textContent = "Email is required";
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(email.value)) {
    email.nextElementSibling.textContent = "Enter valid email";
    isValid = false;
  }

  if (message.value.trim() === "") {
    message.nextElementSibling.textContent = "Message is required";
    isValid = false;
  }

  if (!isValid) return;

  sendBtn.disabled = true;
  sendBtn.textContent = "Sending...";

  emailjs.send("service_zmpfta6", "template_ryel98r", {
    name: name.value,
    email: email.value,
    message: message.value
  })
  .then(function(response) {
      console.log("SUCCESS!", response.status, response.text);
      statusDiv.textContent = "Message sent successfully!";
      statusDiv.className = "success-message";
      form.reset();
  }, function(error) {
      statusDiv.textContent = "Failed to send message. Please try again.";
      statusDiv.className = "fail-message";
      console.log("FAILED...", error);
  })
  .finally(() => {
      sendBtn.disabled = false;
      sendBtn.textContent = "Send Message";
  });

});

function copyEmail() {
  const email = document.getElementById("emailText").innerText;
  const tooltip = document.getElementById("copyTooltip");

  navigator.clipboard.writeText(email).then(() => {
    tooltip.classList.add("show");

    setTimeout(() => {
      tooltip.classList.remove("show");
    }, 1500);
  });
}