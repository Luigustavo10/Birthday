// Configuración
const phrases = [
  "Você é a estrela que ilumina meu universo",

"Cada momento ao seu lado é um presente",

"Seu sorriso é meu lugar favorito",

"Você é meu pensamento favorito",

"Com você até o fim do universo!",

"Você é meu sonho realizado", 

"Eu te amo mais que Um Big tasty do MC",
];

// Variables
let currentSlide = 0;
let slideInterval;
const totalSlides = phrases.length;
const starsContainer = document.getElementById("stars");
const introScreen = document.getElementById("intro-screen");
const heart = document.getElementById("heart");
const bgMusic = document.getElementById("bg-music");
const progressDots = document.getElementById("progress-dots");
const slides = document.querySelectorAll(".slide");


function init() {
  createProgressDots();
  preloadImages();
  setEventListeners();
}

function createProgressDots() {
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    dot.setAttribute("data-index", i);
    if (i === 0) dot.classList.add("active");
    progressDots.appendChild(dot);
  }
}

function preloadImages() {
  const images = document.querySelectorAll(".slide img");
  images.forEach((img) => {
    const image = new Image();
    image.src = img.src;
  });
}

const hackerLetters = "01!@#$%^&*()_+-=[]{}|;:,.<>?/";

function hackerEffect(element, finalText, iterations = 3) {
  let iteration = 0;

  const interval = setInterval(() => {
    element.textContent = element.textContent
      .split("")
      .map((letter, index) => {
        if (index < iteration || letter === " ") {
          return finalText[index];
        }
        return hackerLetters[Math.floor(Math.random() * hackerLetters.length)];
      })
      .join("");

    if (iteration >= finalText.length) {
      clearInterval(interval);
      element.classList.add("complete"); 
    }

    iteration += 1 / iterations;
  }, 30);
}

function createStars() {
  const starCount = 100;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    const size = Math.random() * 2 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * -100}px`;

    const duration = Math.random() * 10 + 5;
    star.style.animationDuration = `${duration}s`;

    star.style.animationDelay = `${Math.random() * 5}s`;

    starsContainer.appendChild(star);
  }
}


function showSlide(index) {

  if (index < 0) index = totalSlides - 1;
  if (index >= totalSlides) index = 0;

  currentSlide = index;


  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  slides[index].classList.add("active");


  document.querySelectorAll(".dot").forEach((dot, i) => {
    if (i === index) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });


  document.querySelectorAll(".hacker-text").forEach((text) => {
    text.classList.remove("complete");
  });


  const messageElement = document.querySelector(
    `#message${index + 1} .hacker-text`
  );
  hackerEffect(messageElement, phrases[index]);


  resetSlideInterval();
}


function nextSlide() {
  showSlide((currentSlide + 1) % totalSlides);
}

function prevSlide() {
  showSlide((currentSlide - 1 + totalSlides) % totalSlides);
}


function startPresentation() {
  introScreen.style.opacity = "0";
  setTimeout(() => {
    introScreen.style.display = "none";
  }, 1000);

  createStars();
  showSlide(0);

 
  bgMusic.volume = 0.3;

  

  bgMusic.play().catch((e) => console.log("Autoplay bloqueado:", e));

  resetSlideInterval();
}


function resetSlideInterval() {
  if (slideInterval) clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 8000);
}

function setEventListeners() {

  heart.addEventListener("click", startPresentation);


  document.addEventListener("click", (e) => {
    if (
      introScreen.style.display === "none" &&
      !e.target.classList.contains("dot")
    ) {
      nextSlide();
    }
  });


  document.addEventListener("keydown", (e) => {
    if (introScreen.style.display === "none") {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    }
  });


  document.querySelectorAll(".dot").forEach((dot) => {
    dot.addEventListener("click", (e) => {
      const index = parseInt(e.target.getAttribute("data-index"));
      showSlide(index);
    });
  });


  window.addEventListener("load", adjustImages);
  window.addEventListener("resize", adjustImages);
}


function adjustImages() {
  const images = document.querySelectorAll(".slide img");
  const size = Math.min(window.innerWidth * 0.8, window.innerHeight * 0.5, 300);

  images.forEach((img) => {
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;
  });
}


init();
