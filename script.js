/* =========================================================
   LUMIÈRE BEAUTY STUDIO
   JavaScript — Premium Demo Website
   ========================================================= */

// ================= LOADING SCREEN =================

const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 900);
});


// ================= NAVBAR ON SCROLL =================

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  navLinks.classList.toggle("open");
  document.body.classList.toggle("no-scroll");
});

// Fecha o menu quando clicar em um link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    navLinks.classList.remove("open");
    document.body.classList.remove("no-scroll");
  });
});


// ================= SCROLL REVEAL ANIMATIONS =================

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
    threshold: 0.12
  }
);

revealElements.forEach((element) => {
  observer.observe(element);
});


// ================= SERVICE BOOKING BUTTONS =================

const serviceButtons = document.querySelectorAll("[data-service]");
const serviceSelect = document.getElementById("service");

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedService = button.dataset.service;

    serviceSelect.value = selectedService;

    document.getElementById("booking").scrollIntoView({
      behavior: "smooth"
    });

    setTimeout(() => {
      serviceSelect.focus();
    }, 700);
  });
});


// ================= GALLERY LIGHTBOX =================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");

    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;

    lightbox.classList.add("open");
    document.body.classList.add("no-scroll");
  });
});

function closeGallery() {
  lightbox.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

closeLightbox.addEventListener("click", closeGallery);

// Fecha ao clicar fora da imagem
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeGallery();
  }
});


// ================= TESTIMONIAL SLIDER =================

// Todos os depoimentos abaixo são fictícios e utilizados
// exclusivamente como demonstração do projeto.

const reviews = [
  {
    text: "The kind of place where you walk in for a haircut and leave feeling like the best version of yourself.",
    name: "Clara M.",
    stars: "★★★★★"
  },
  {
    text: "Every detail feels intentional. The atmosphere is beautiful, calm and the experience feels genuinely personal.",
    name: "Olivia R.",
    stars: "★★★★★"
  },
  {
    text: "My color has never looked this natural. I loved the consultation and how much attention was given to what I wanted.",
    name: "Emma L.",
    stars: "★★★★★"
  }
];

let currentReview = 0;

const reviewText = document.getElementById("reviewText");
const reviewName = document.getElementById("reviewName");
const reviewStars = document.getElementById("reviewStars");

const prevReview = document.getElementById("prevReview");
const nextReview = document.getElementById("nextReview");

function showReview(index) {
  reviewText.style.opacity = "0";
  reviewName.style.opacity = "0";
  reviewStars.style.opacity = "0";

  setTimeout(() => {
    reviewText.textContent = reviews[index].text;
    reviewName.textContent = reviews[index].name;
    reviewStars.textContent = reviews[index].stars;

    reviewText.style.opacity = "1";
    reviewName.style.opacity = "1";
    reviewStars.style.opacity = "1";
  }, 180);
}

nextReview.addEventListener("click", () => {
  currentReview++;

  if (currentReview >= reviews.length) {
    currentReview = 0;
  }

  showReview(currentReview);
});

prevReview.addEventListener("click", () => {
  currentReview--;

  if (currentReview < 0) {
    currentReview = reviews.length - 1;
  }

  showReview(currentReview);
});

// Troca automática a cada 7 segundos
setInterval(() => {
  currentReview++;

  if (currentReview >= reviews.length) {
    currentReview = 0;
  }

  showReview(currentReview);
}, 7000);


// ================= BOOKING FORM =================

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const dateInput = document.getElementById("date");

// Impede o usuário de escolher uma data anterior a hoje
const today = new Date().toISOString().split("T")[0];
dateInput.min = today;

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const service = document.getElementById("service").value;
  const artist = document.getElementById("artist").value;
  const date = dateInput.value;
  const time = document.getElementById("time").value;
  const name = document.getElementById("guestName").value.trim();
  const email = document.getElementById("email").value.trim();

  formMessage.className = "form-message";

  // Validação simples
  if (!service || !artist || !date || !time || !name || !email) {
    formMessage.textContent = "Please complete all fields before continuing.";
    formMessage.classList.add("error");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.classList.add("error");
    return;
  }

  // Demonstração de envio
  formMessage.textContent =
    `Thank you, ${name}! ✨ This is a demonstration website, so your appointment was not actually sent.`;

  formMessage.classList.add("success");

  bookingForm.reset();
  dateInput.min = today;
});


// ================= ESCAPE KEY =================

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeGallery();
  }
});


// ================= SMOOTH SCROLL FOR INTERNAL LINKS =================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

console.log("✨ LUMIÈRE Beauty Studio loaded successfully.");