// BUTTON CLICK EFFECT

const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("mouseenter", () => {
    button.style.transform = "translateY(-5px)";
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translateY(0px)";
  });
});

// HERO BUTTONS

const startJourney = document.querySelector(".primary-btn");

startJourney.addEventListener("click", () => {
  window.open("https://www.booking.com", "_blank");
});

const watchVideo = document.querySelector(".secondary-btn");

watchVideo.addEventListener("click", () => {
  window.open("https://www.youtube.com/watch?v=35npVaFGHMY", "_blank");
});

// CARD BUTTONS

const bookButtons = document.querySelectorAll(".card-content button");

bookButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    window.open("https://www.google.com/travel/", "_blank");
  });
});

// DOWNLOAD APP BUTTON

const downloadBtn = document.querySelector(".about-right button");

downloadBtn.addEventListener("click", () => {
  alert("Travel App Coming Soon 🚀");
});

// NAVBAR SCROLL EFFECT

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0,0,0,0.6)";
    navbar.style.backdropFilter = "blur(16px)";
  } else {
    navbar.style.background = "rgba(255,255,255,0.08)";
  }
});

// SCROLL ANIMATION

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  cards.forEach((card) => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < window.innerHeight - 100) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
});

// INITIAL CARD STYLE

cards.forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(80px)";
  card.style.transition = "0.8s";
});