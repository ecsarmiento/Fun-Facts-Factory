Fun Facts Factory - Complete script.js
Instructions: Open this file in Word, press Ctrl+A to select all text below the line, or copy only the JavaScript code block into your GitHub script.js file and commit changes.
------------------------------------------------------------
/* ==========================================================================
   FUN FACTS FACTORY - VANILLA JAVASCRIPT (script.js)
   ========================================================================== */

// 1. STARTER DATABASE: 42 True Fun Facts across 5 Categories
const TRUE_FACTS = [
  // SCIENCE (9)
  { id: 1, category: "Science", text: "Hot water can freeze faster than cold water under certain conditions, a phenomenon called the Mpemba effect." },
  { id: 2, category: "Science", text: "Bananas are naturally slightly radioactive because they are rich in potassium-40." },
  { id: 3, category: "Science", text: "A single bolt of lightning is five times hotter than the surface of the Sun." },
  { id: 4, category: "Science", text: "Your stomach gets a brand-new lining every 3 to 4 days so it doesn't digest itself." },
  { id: 5, category: "Science", text: "Helium can flow uphill against gravity when cooled to near absolute zero, becoming a superfluid." },
  { id: 6, category: "Science", text: "Humans share about 60% of their DNA with bananas." },
  { id: 7, category: "Science", text: "Glass is neither a true solid nor a liquid—it is an amorphous solid." },
  { id: 8, category: "Science", text: "Sound travels more than four times faster in water than it does in air." },
  { id: 9, category: "Science", text: "A teaspoon of honey represents the life's work of about 12 honeybees." },

  // SPACE (8)
  { id: 10, category: "Space", text: "A single day on Venus is longer than an entire year on Venus." },
  { id: 11, category: "Space", text: "Neutron stars are so dense that a teaspoon of one would weigh about 6 billion tons on Earth." },
  { id: 12, category: "Space", text: "Footprints left by Apollo astronauts on the Moon will likely stay there for millions of years because there is no wind." },
  { id: 13, category: "Space", text: "Saturn is the only planet in our solar system less dense than water—it would float in a giant bathtub." },
  { id: 14, category: "Space", text: "In space, two pieces of the same type of bare metal will permanently fuse together if they touch (cold welding)." },
  { id: 15, category: "Space", text: "There are more stars in the universe than grains of sand on all of Earth's beaches." },
  { id: 16, category: "Space", text: "Olympus Mons on Mars is nearly three times taller than Mount Everest." },
  { id: 17, category: "Space", text: "Space isn't completely silent—plasma waves and magnetic fields create eerie radio vibrations." },

  // ANIMALS (9)
  { id: 18, category: "Animals", text: "Wombats are the only known animals in the world that produce cube-shaped poop." },
  { id: 19, category: "Animals", text: "Octopuses have three hearts, nine brains, and blue copper-based blood." },
  { id: 20, category: "Animals", text: "Sea otters hold hands while sleeping so they don't drift apart in ocean currents." },
  { id: 21, category: "Animals", text: "A group of flamingos is officially called a 'flamboyance.'" },
  { id: 22, category: "Animals", text: "Cows have best friends and get visibly stressed when separated from them." },
  { id: 23, category: "Animals", text: "Sharks existed on Earth before trees and even before the rings of Saturn formed." },
  { id: 24, category: "Animals", text: "Axolotls can regenerate entire limbs, parts of their heart, and even sections of their brain." },
  { id: 25, category: "Animals", text: "Mantis shrimp can punch with the speed of a .22 caliber bullet, boiling the water around their claws." },
  { id: 26, category: "Animals", text: "Butterflies taste with tiny sensors located on their feet." },

  // HISTORY (8)
  { id: 27, category: "History", text: "Oxford University is older than the Aztec Empire." },
  { id: 28, category: "History", text: "Cleopatra lived closer in time to the first Moon landing than to the construction of the Great Pyramid of Giza." },
  { id: 29, category: "History", text: "In 1932, Australia actually fought—and lost—a military operation against wild emus." },
  { id: 30, category: "History", text: "Ancient Romans used crushed mouse brains as a paste to clean and whiten their teeth." },
  { id: 31, category: "History", text: "Nintendo was founded in 1889 as a company that made handmade playing cards." },
  { id: 32, category: "History", text: "Vikings never actually wore horned helmets—that myth came from 19th-century opera costumes." },
  { id: 33, category: "History", text: "In the 1830s, tomato ketchup was sold as a medicine to cure indigestion." },
  { id: 34, category: "History", text: "The shortest war in recorded history lasted just 38 minutes between Britain and Zanzibar in 1896." },

  // WEIRD & FUNNY (8)
  { id: 35, category: "Weird & Funny", text: "Scotland's official national animal is the unicorn." },
  { id: 36, category: "Weird & Funny", text: "The inventor of the Pringles can, Fredric Baur, had a portion of his ashes buried inside one." },
  { id: 37, category: "Weird & Funny", text: "Pool noodles were originally invented as concrete-filling foam rods for construction." },
  { id: 38, category: "Weird & Funny", text: "The dot over the lowercase letters 'i' and 'j' has an official name: a 'tittle.'" },
  { id: 39, category: "Weird & Funny", text: "A fear of long words is ironically named 'hippopotomonstrosesquippedaliophobia.'" },
  { id: 40, category: "Weird & Funny", text: "In Switzerland, it is illegal to own just one guinea pig because they get lonely." },
  { id: 41, category: "Weird & Funny", text: "The hashtag symbol (#) is technically called an 'octothorpe.'" },
  { id: 42, category: "Weird & Funny", text: "Bubble wrap was originally invented in 1957 to be used as textured 3D wallpaper." }
];

// 2. "CAP" (FICTION) STATEMENTS FOR THE FACT-OR-CAP MINI-GAME
const CAP_STATEMENTS = [
  { id: 101, category: "Animals", text: "Goldfish only have a 3-second memory span.", explanation: "CAP! Goldfish can actually remember things for months and can even be trained to navigate mazes." },
  { id: 102, category: "Space", text: "The Great Wall of China is the only man-made structure visible from the Moon with the naked eye.", explanation: "CAP! From the Moon, you can't see any man-made structures without a telescope." },
  { id: 103, category: "Science", text: "Lightning never strikes the same place twice.", explanation: "CAP! Tall structures like the Empire State Building get struck around 25 times every year." },
  { id: 104, category: "Animals", text: "Chameleons change their skin color solely to camouflage into whatever background they touch.", explanation: "CAP! Chameleons mostly change color to regulate body temperature and communicate mood." },
  { id: 105, category: "Science", text: "Humans only use 10% of their brains.", explanation: "CAP! Brain scans show we use virtually every part of our brain throughout a normal day." },
  { id: 106, category: "Animals", text: "Bats are completely blind and rely only on echolocation.", explanation: "CAP! All bat species can see, and many large fruit bats actually have excellent eyesight." },
  { id: 107, category: "History", text: "Napoleon Bonaparte was unusually short for a man of his era.", explanation: "CAP! He was around 5'7\" (1.70 m), which was slightly above average for a Frenchman in the 1800s." },
  { id: 108, category: "Science", text: "Swallowed chewing gum stays in your stomach for seven years.", explanation: "CAP! Your body can't digest the gum base, so it passes right through your system in a few days." },
  { id: 109, category: "Animals", text: "Bulls become enraged specifically when they see the color red.", explanation: "CAP! Bulls are colorblind to red—they charge at the rapid waving movement of the cape." },
  { id: 110, category: "Space", text: "The Sun is actually yellow in color when viewed from space.", explanation: "CAP! The Sun emits white light; Earth's atmosphere scatters blue light, making it look yellow to us." },
  { id: 111, category: "Science", text: "Hair and fingernails continue growing after a person dies.", explanation: "CAP! The skin dehydrates and shrinks back, which only creates the illusion that nails and hair grew." },
  { id: 112, category: "Weird & Funny", text: "Eating carrots will give you superhuman night vision.", explanation: "CAP! This myth was spread by the British Royal Air Force in WWII to hide their new radar technology." },
  { id: 113, category: "Animals", text: "Ostriches bury their heads in the sand whenever they feel threatened.", explanation: "CAP! They actually flop flat on the ground or run away at speeds up to 45 mph." },
  { id: 114, category: "Science", text: "Dropping a penny from the Empire State Building can crack the sidewalk below.", explanation: "CAP! Air resistance limits a penny's terminal velocity to about 50 mph—not enough to do real damage." },
  { id: 115, category: "History", text: "Albert Einstein failed his high school math classes.", explanation: "CAP! Einstein mastered differential and integral calculus before he even turned 15." }
];

// 3. APP STATE & LOCALSTORAGE INITIALIZATION
let currentMode = "factory";
let selectedCategory = "All";
let currentItem = null;
let lastFactId = null;
let soundEnabled = true;

let savedFacts = JSON.parse(localStorage.getItem("fff_saved_facts") || "[]");
let streak = 0;
let bestStreak = Number(localStorage.getItem("fff_best_streak") || "0");

// 4. DOM ELEMENT REFERENCES
const factCard = document.getElementById("factCard");
const factCategoryBadge = document.getElementById("factCategoryBadge");
const factNumber = document.getElementById("factNumber");
const factText = document.getElementById("factText");
const produceBtn = document.getElementById("produceBtn");
const produceBtnLabel = document.getElementById("produceBtnLabel");
const conveyorBelt = document.querySelector(".conveyor-belt");

const soundToggle = document.getElementById("soundToggle");
const themeToggle = document.getElementById("themeToggle");
const openCrateBtn = document.getElementById("openCrateBtn");
const closeCrateBtn = document.getElementById("closeCrateBtn");
const crateModal = document.getElementById("crateModal");
const crateCount = document.getElementById("crateCount");
const savedList = document.getElementById("savedList");
const toast = document.getElementById("toast");

const factoryModeBtn = document.getElementById("factoryModeBtn");
const gameModeBtn = document.getElementById("gameModeBtn");
const categoryBar = document.getElementById("categoryBar");
const catButtons = document.querySelectorAll(".cat-btn");
const gameScoreboard = document.getElementById("gameScoreboard");
const streakCountEl = document.getElementById("streakCount");
const bestStreakCountEl = document.getElementById("bestStreakCount");

const cardActions = document.getElementById("cardActions");
const favBtn = document.getElementById("favBtn");
const copyBtn = document.getElementById("copyBtn");
const shareBtn = document.getElementById("shareBtn");
const quizActions = document.getElementById("quizActions");
const guessFactBtn = document.getElementById("guessFactBtn");
const guessCapBtn = document.getElementById("guessCapBtn");
const quizFeedback = document.getElementById("quizFeedback");
const quizResultTitle = document.getElementById("quizResultTitle");
const quizExplanation = document.getElementById("quizExplanation");

// 5. WEB AUDIO API SYNTHESIZER
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playSound(type) {
  if (!soundEnabled || !AudioCtx) return;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === "suspended") audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const now = audioCtx.currentTime;

  if (type === "lever") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.18);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    osc.start(now);
    osc.stop(now + 0.2);
  } else if (type === "win") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.1);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    osc.start(now);
    osc.stop(now + 0.3);
  } else if (type === "lose") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.linearRampToValueAtTime(110, now + 0.25);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
    osc.start(now);
    osc.stop(now + 0.28);
  }
}

// 6. CORE FACTORY PRODUCTION LOGIC
function getNextItem() {
  if (currentMode === "factory") {
    const pool = selectedCategory === "All"
      ? TRUE_FACTS
      : TRUE_FACTS.filter(f => f.category === selectedCategory);

    const filteredPool = pool.length > 1 ? pool.filter(f => f.id !== lastFactId) : pool;
    const chosen = filteredPool[Math.floor(Math.random() * filteredPool.length)];
    lastFactId = chosen.id;
    return { ...chosen, isFact: true };
  } else {
    const pickTrue = Math.random() < 0.5;
    const pool = pickTrue ? TRUE_FACTS : CAP_STATEMENTS;
    const filteredPool = pool.filter(item => item.id !== lastFactId);
    const chosen = filteredPool[Math.floor(Math.random() * filteredPool.length)];
    lastFactId = chosen.id;
    return {
      ...chosen,
      isFact: pickTrue,
      explanation: chosen.explanation || "100% FACT! This statement is completely true."
    };
  }
}

function produceNewCard() {
  playSound("lever");
  conveyorBelt.classList.add("running");
  factCard.classList.add("slide-out");

  setTimeout(() => {
    currentItem = getNextItem();
    renderCard(currentItem);

    factCard.classList.remove("slide-out");
    factCard.classList.add("slide-in-start");
    void factCard.offsetWidth;
    factCard.classList.remove("slide-in-start");
    conveyorBelt.classList.remove("running");
  }, 260);
}

function renderCard(item) {
  factCategoryBadge.textContent = item.category;
  factNumber.textContent = `#${String(item.id).padStart(3, "0")}`;
  factText.textContent = item.text;

  quizFeedback.classList.add("hidden");
  quizFeedback.classList.remove("correct", "wrong");
  guessFactBtn.disabled = false;
  guessCapBtn.disabled = false;

  updateSaveButtonState();
}

// 7. FACT-OR-CAP MINI-GAME HANDLER
function handleQuizGuess(userGuessedFact) {
  if (!currentItem) return;

  guessFactBtn.disabled = true;
  guessCapBtn.disabled = true;

  const isCorrect = userGuessedFact === currentItem.isFact;
  quizFeedback.classList.remove("hidden");

  if (isCorrect) {
    playSound("win");
    streak++;
    if (streak > bestStreak) {
      bestStreak = streak;
      localStorage.setItem("fff_best_streak", bestStreak);
    }
    quizFeedback.classList.add("correct");
    quizResultTitle.textContent = "🎉 Spot On!";
    launchConfetti();
  } else {
    playSound("lose");
    streak = 0;
    quizFeedback.classList.add("wrong");
    quizResultTitle.textContent = "❌ Busted!";
  }

  quizExplanation.textContent = currentItem.explanation;
  streakCountEl.textContent = streak;
  bestStreakCountEl.textContent = bestStreak;
}

// 8. FAVORITES / SAVED CRATE (LOCALSTORAGE)
function updateCrateBadge() {
  crateCount.textContent = savedFacts.length;
}

function updateSaveButtonState() {
  if (!currentItem || !currentItem.isFact) {
    favBtn.classList.add("hidden");
    return;
  }
  favBtn.classList.remove("hidden");
  const isSaved = savedFacts.some(f => f.id === currentItem.id);
  favBtn.textContent = isSaved ? "❤️ Saved" : "🤍 Save";
  favBtn.classList.toggle("saved", isSaved);
}

function toggleSaveFact() {
  if (!currentItem || !currentItem.isFact) return;

  const existingIndex = savedFacts.findIndex(f => f.id === currentItem.id);
  if (existingIndex > -1) {
    savedFacts.splice(existingIndex, 1);
    showToast("Removed from Saved Crate");
  } else {
    savedFacts.unshift({
      id: currentItem.id,
      category: currentItem.category,
      text: currentItem.text
    });
    showToast("Saved to your Crate! 📦");
  }

  localStorage.setItem("fff_saved_facts", JSON.stringify(savedFacts));
  updateCrateBadge();
  updateSaveButtonState();
}

function renderSavedCrate() {
  savedList.innerHTML = "";
  if (savedFacts.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.style.cssText = "color: var(--text-muted); text-align: center; padding: 1.5rem 0;";
    emptyMsg.textContent = "Your crate is empty! Save some fun facts while exploring.";
    savedList.appendChild(emptyMsg);
    return;
  }

  savedFacts.forEach(fact => {
    const itemEl = document.createElement("div");
    itemEl.className = "saved-item";

    const infoDiv = document.createElement("div");
    const catSmall = document.createElement("small");
    catSmall.style.cssText = "font-weight: 700; color: var(--blue-electric);";
    catSmall.textContent = fact.category;

    const textP = document.createElement("p");
    textP.textContent = fact.text;

    infoDiv.appendChild(catSmall);
    infoDiv.appendChild(textP);

    const delBtn = document.createElement("button");
    delBtn.className = "remove-saved-btn";
    delBtn.title = "Remove";
    delBtn.textContent = "🗑️";
    delBtn.addEventListener("click", () => {
      savedFacts = savedFacts.filter(f => f.id !== fact.id);
      localStorage.setItem("fff_saved_facts", JSON.stringify(savedFacts));
      updateCrateBadge();
      updateSaveButtonState();
      renderSavedCrate();
    });

    itemEl.appendChild(infoDiv);
    itemEl.appendChild(delBtn);
    savedList.appendChild(itemEl);
  });
}

// 9. COPY, SHARE & TOAST UTILITIES
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyCurrentFact() {
  if (!currentItem) return;
  try {
    await navigator.clipboard.writeText(`🏭 Fun Fact: ${currentItem.text}`);
    showToast("Fact copied to clipboard! 📋");
  } catch {
    showToast("Could not copy text.");
  }
}

async function shareCurrentFact() {
  if (!currentItem) return;
  const shareText = `🏭 Fun Facts Factory: ${currentItem.text}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "Fun Facts Factory", text: shareText });
    } catch {
      // User cancelled share
    }
  } else {
    copyCurrentFact();
  }
}

// 10. LIGHTWEIGHT CONFETTI BURST
function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#facc15", "#2563eb", "#16a34a", "#ec4899", "#f97316"];
  const pieces = Array.from({ length: 45 }, () => ({
    x: canvas.width / 2,
    y: canvas.height / 2,
    vx: (Math.random() - 0.5) * 14,
    vy: (Math.random() - 0.7) * 14,
    size: Math.random() * 7 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 60
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;
    pieces.forEach(p => {
      if (p.life > 0) {
        active = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.45;
        p.life--;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    });
    if (active) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}

// 11. EVENT LISTENERS
produceBtn.addEventListener("click", produceNewCard);

catButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    catButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCategory = btn.dataset.category;
    produceNewCard();
  });
});

factoryModeBtn.addEventListener("click", () => {
  if (currentMode === "factory") return;
  currentMode = "factory";
  factoryModeBtn.classList.add("active");
  gameModeBtn.classList.remove("active");
  categoryBar.classList.remove("hidden");
  gameScoreboard.classList.add("hidden");
  cardActions.classList.remove("hidden");
  quizActions.classList.add("hidden");
  produceBtnLabel.textContent = "PRODUCE FACT";
  produceNewCard();
});

gameModeBtn.addEventListener("click", () => {
  if (currentMode === "game") return;
  currentMode = "game";
  gameModeBtn.classList.add("active");
  factoryModeBtn.classList.remove("active");
  categoryBar.classList.add("hidden");
  gameScoreboard.classList.remove("hidden");
  cardActions.classList.add("hidden");
  quizActions.classList.remove("hidden");
  produceBtnLabel.textContent = "NEXT CHALLENGE";
  bestStreakCountEl.textContent = bestStreak;
  produceNewCard();
});

guessFactBtn.addEventListener("click", () => handleQuizGuess(true));
guessCapBtn.addEventListener("click", () => handleQuizGuess(false));

favBtn.addEventListener("click", toggleSaveFact);
copyBtn.addEventListener("click", copyCurrentFact);
shareBtn.addEventListener("click", shareCurrentFact);

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = soundEnabled ? "🔊" : "🔇";
  showToast(soundEnabled ? "Sound effects ON" : "Sound effects MUTED");
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("fff_dark_mode", isDark);
});

openCrateBtn.addEventListener("click", () => {
  renderSavedCrate();
  crateModal.classList.remove("hidden");
});

closeCrateBtn.addEventListener("click", () => crateModal.classList.add("hidden"));
crateModal.addEventListener("click", e => {
  if (e.target === crateModal) crateModal.classList.add("hidden");
});

// 12. INITIALIZE ON PAGE LOAD
(function init() {
  if (localStorage.getItem("fff_dark_mode") === "true") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
  }
  updateCrateBadge();
  bestStreakCountEl.textContent = bestStreak;
  produceNewCard();
})();
