import { mathSigns } from "./constants.js";
import {
  calc,
  getRandomNumber,
  getRandomNumberArray,
  readyRandomNumbers,
} from "./functions.js";
import { elBoxes } from "./html-elements.js";

const elQuestion = document.getElementById("question");
const elTimer = document.getElementById("timer");
const elScore = document.getElementById("score");

let score = 0;
let timer = 7;
let countdown;

function init() {
  clearInterval(countdown);
  timer = 7;
  elTimer.textContent = `⏳ ${timer}`;

  let a = getRandomNumber(9);
  let b = getRandomNumber(9);
  const signsIndex = getRandomNumber(mathSigns.length - 1);
  const sign = mathSigns[signsIndex];

  if (sign === "/") {
    while (a < b || a % b !== 0) {
      a = getRandomNumber(9);
      b = getRandomNumber(9);
    }
  }

  const result = calc(`${a}${sign}${b}`);
  const array = getRandomNumberArray(16, result);
  const readyArray = readyRandomNumbers(array, result);

  elQuestion.textContent = `${a} ${sign} ${b} = ?`;

  elBoxes.forEach((box, i) => {
    box.textContent = readyArray[i];
    box.classList.remove("bg-green-400", "bg-red-400");
    box.classList.add("bg-blue-300");

    box.onclick = () => {
      if (readyArray[i] === result) {
        box.classList.remove("bg-blue-300");
        box.classList.add("bg-green-400");

        elQuestion.textContent = `${a} ${sign} ${b} = ${result}`;
        score++;
        elScore.textContent = `✅ To‘g‘ri: ${score}`;
      } else {
        box.classList.remove("bg-blue-300");
        box.classList.add("bg-red-400");
      }
    };
  });

  countdown = setInterval(() => {
    timer--;
    elTimer.textContent = `⏳ ${timer}`;
    if (timer === 0) {
      clearInterval(countdown);
      init();
    }
  }, 1000);

  console.log(`${a} ${sign} ${b} = ${result}`);
}

init();
