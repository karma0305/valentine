"use strict";

const nailongGifs = [
  "https://tenor.com/view/nailong-nailong-dragon-nailong-cute-nailong-crying-crying-gif-2746559014215397381",
  "https://media1.tenor.com/m/o5YT1QY4mRsAAAAC/okii.gif",
  "https://media1.tenor.com/m/zA6QHKBQrRAAAAAC/sad-nailong.gif",
  "https://media1.tenor.com/m/8AuWgDmgPBIAAAAC/baongoc-dtbncuti.giff",
  "https://media1.tenor.com/m/rgoD73OyZUEAAAAC/fat-dude.gif",
  "https://media1.tenor.com/m/wQeo-dOgL9QAAAAC/nailong-crying-nailong.gif",
  

];

const title = document.querySelector(".title");
const btnContainer = document.querySelector(".buttons");
const yesBtn = document.querySelector(".btn-yes");
const noBtn = document.querySelector(".btn-no");
const img = document.querySelector(".img");

const MAX_IMAGES = 5;
let play = true;
let noCount = 0;
let noButtonSize = 1;
let yesButtonSize = 1;

yesBtn.addEventListener("click", () => {
  title.innerHTML = "Yay! I knew you would say yes! 💗";
  btnContainer.classList.add("hidden");
  changeImage("yes");
});

noBtn.addEventListener("click", () => {
  if (play) {
    noCount++;
    const imageIndex = Math.min(noCount, MAX_IMAGES);
    changeImage(imageIndex);
    resizeYesButton();
    shrinkNoButton();
    updateNoButtonText();
    if (noCount === MAX_IMAGES) play = false;
  }
});

function resizeYesButton() {
  yesButtonSize *= 1.2;
  yesBtn.style.transform = `scale(${yesButtonSize})`;
}

function shrinkNoButton() {
  noButtonSize *= 0.90;
  noBtn.style.transform = `scale(${noButtonSize})`;
}

function generateMessage(noCount) {
  const messages = [
    "No 😔",
    "Are you sure? 🥺",
    "Please??? 💔 ",
    "I'm still hoping 💔 ",
    "Don't do this to me 💔",
    "I'm gonna cry :(",
  ];
  return messages[Math.min(noCount, messages.length - 1)];
}

function changeImage(image) {
  img.src =
    image === "yes"
      ? "https://media1.tenor.com/m/2SzlD_vQ4sIAAAAC/nai-long.gif"
      : nailongGifs[image];
}

function updateNoButtonText() {
  noBtn.innerHTML = generateMessage(noCount);
}