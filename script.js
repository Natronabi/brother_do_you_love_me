const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

// /change the postion of no button
noBtn.addEventListener("mouseover", () => {
  const newX = Math.floor(Math.random() * questionContainer.offsetWidth);
  const newY = Math.floor(Math.random() * questionContainer.offsetWidth);

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
});

// yes button functionality

yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  const timeoutId = setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    startSlideshow();
  }, 3000);
});

/* Slayt Gösterisi Kodları */
const slideshowImg = document.getElementById("slideshow");
let currentPhotoIndex = 1;
const totalPhotos = 13;

function startSlideshow() {
  // Tam bir kutlama efekti
  var duration = 3 * 1000; // 3 saniye sürsün
  var animationEnd = Date.now() + duration;
  var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  var interval = setInterval(function () {
    var timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    var particleCount = 50 * (timeLeft / duration);
    // Rastgele yerlerden fırlat
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
  }, 250);
  const music = document.getElementById("background-music");
  music.volume = 0.5; // Ses seviyesi (0.0 ile 1.0 arası)
  music.play();
  // İlk fotoğrafı göstererek başla
  slideshowImg.src = `foto${currentPhotoIndex}.jpg`;

  // Her 2.5 saniyede (2500 milisaniye) bir çalışacak döngü
  setInterval(() => {
    currentPhotoIndex++; // Sayıyı bir artır

    // Eğer 13'ü geçerse tekrar 1'e dön
    if (currentPhotoIndex > totalPhotos) {
      currentPhotoIndex = 1;
    }

    // Yeni fotoğrafı yükle
    slideshowImg.src = `foto${currentPhotoIndex}.jpg`;
  }, 2500);
}