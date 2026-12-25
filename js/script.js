const introScreen = document.getElementById("introScreen");
const giftsScreen = document.getElementById("giftsScreen");
const revealScreen = document.getElementById("revealScreen");
const giftCards = [...document.querySelectorAll(".gift-card")];

const gifts = [
  { name: "Una sorpresa especial", image: "img/stray.png" },
  { name: "Un detalle para ti", image: "img/it takes two.jpg" },
  { name: "Algo que elegí con cariño", image: "img/collar bleach.png" },
  { name: "Un secretito navideño", image: "img/paraguas catana.png" }
];

let selectedGift = null;
let isDrawing = false;

function showScreen(screen) {
  [introScreen, giftsScreen, revealScreen].forEach(item => {
    item.hidden = item !== screen;
    item.classList.toggle("active", item === screen);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function revealGift(index) {
  selectedGift = index;
  const gift = gifts[index];
  document.getElementById("chosenImage").src = gift.image;
  document.getElementById("chosenImage").alt = gift.name;
  document.getElementById("giftName").textContent = gift.name;
  showScreen(revealScreen);
}

document.getElementById("startButton").addEventListener("click", () => showScreen(giftsScreen));
document.getElementById("backButton").addEventListener("click", () => showScreen(introScreen));
document.getElementById("againButton").addEventListener("click", () => {
  giftCards.forEach(card => card.classList.remove("selected", "winner", "shuffling"));
  selectedGift = null;
  showScreen(giftsScreen);
});

giftCards.forEach(card => {
  card.addEventListener("click", () => {
    if (isDrawing) return;
    const index = Number(card.dataset.gift);
    giftCards.forEach(item => item.classList.remove("selected"));
    card.classList.add("selected");
    // Al tocar una tarjeta se marca la elección; el segundo toque confirma.
    if (selectedGift === index) {
      revealGift(index);
    } else {
      selectedGift = index;
      document.querySelector(".choice-hint").textContent = "¡Esa te gusta! Tócala otra vez para confirmar tu elección.";
    }
  });
});

document.getElementById("drawButton").addEventListener("click", () => {
  if (isDrawing) return;
  isDrawing = true;
  selectedGift = null;
  giftCards.forEach(card => card.classList.remove("selected", "winner"));
  giftCards.forEach(card => card.classList.add("shuffling"));
  const button = document.getElementById("drawButton");
  button.disabled = true;
  button.textContent = "La suerte está decidiendo... ✨";

  const winner = Math.floor(Math.random() * gifts.length);
  window.setTimeout(() => {
    giftCards.forEach(card => card.classList.remove("shuffling"));
    giftCards[winner].classList.add("winner", "selected");
    window.setTimeout(() => {
      isDrawing = false;
      button.disabled = false;
      button.innerHTML = 'Sortear mi regalo <span>✧</span>';
      revealGift(winner);
    }, 1000);
  }, 2400);
});

// Los navegadores requieren una acción del usuario para iniciar audio.
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pausar música";
      musicToggle.setAttribute("aria-label", "Pausar música");
    } catch (error) {
      musicLabel.textContent = "No se pudo reproducir";
    }
  } else {
    music.pause();
    musicLabel.textContent = "Activar música";
    musicToggle.setAttribute("aria-label", "Activar música");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
