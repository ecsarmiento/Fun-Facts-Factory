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
let currentMode = "factory"; // "factory" or "game"
let selectedCategory = "All";
let currentItem = null;
let lastFactId = null;
let soundEnabled = true;

// Load persisted data from localStorage safely
let savedFacts = JSON.parse(localStorage.getItem("fff_saved_facts")) || [];
let streak = 0;
let bestStreak = Number(localStorage.getItem("fff_best_streak")) || 0;

// 4. DOM ELEMENT REFERENCES
const factCard = document.getElementById("factCard");
const factCategoryBadge = document.getElementById("factCategoryBadge");
const factNumber = document.getElementById("factNumber");
const factText = document.getElementById("factText");
const produceBtn = document.getElementById("produceBtn");
const produceBtnLabel = document.getElementById("produceBtnLabel");
const conveyorBelt = document.querySelector(".conveyor-belt");

// Controls & Modals
const soundToggle = document.getElementById("soundToggle");
