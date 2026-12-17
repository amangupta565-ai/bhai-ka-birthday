
/* =====================================
   THE LOST TREASURE
   VIBHAN CHAURSIYA EDITION
===================================== */

// ALL THREE PUZZLES

const puzzles = [

  {
    title: "The First Mystery",
    label: "THE ANCIENT FOREST",
    icon: "🌲",

    riddle: `I speak without a mouth<br>
             I hear without ears.<br>
             I have no body,<br>
             But I come alive with the wind.<br><br>
             What am I?`,

    answer: "echo",

    hint: "You can hear me in mountains or empty tunnels."
  },

  {
    title: "The Hidden Direction",
    label: "THE FORGOTTEN KINGDOM",
    icon: "🗺️",

    riddle: `I have cities but no houses.<br>
             I have mountains but no trees.<br>
             I have water but no fish.<br><br>
             What am I?`,

    answer: "map",

    hint: "An explorer needs me to find hidden places."
  },

  {
    title: "The Final Secret",
    label: "THE TREASURE CHAMBER",
    icon: "🏰",

    riddle: `The more you take,<br>
             The more you leave behind.<br><br>
             What am I?`,

    answer: "footsteps",

    hint: "Think about walking. What remains behind you?"
  }

];


// GAME VARIABLES

let currentLevel = 0;
let hintUsed = false;
let gameLocked = false;


// GET HTML ELEMENTS

const welcomeScreen =
  document.getElementById("welcomeScreen");

const gameScreen =
  document.getElementById("gameScreen");

const successScreen =
  document.getElementById("successScreen");

const finalScreen =
  document.getElementById("finalScreen");

const startBtn =
  document.getElementById("startBtn");

const submitBtn =
  document.getElementById("submitBtn");

const hintBtn =
  document.getElementById("hintBtn");

const revealBtn =
  document.getElementById("revealBtn");

const answerInput =
  document.getElementById("answerInput");

const feedback =
  document.getElementById("feedback");

const puzzleTitle =
  document.getElementById("puzzleTitle");

const riddleText =
  document.getElementById("riddleText");

const levelLabel =
  document.getElementById("levelLabel");

const levelCounter =
  document.getElementById("levelCounter");

const progressBar =
  document.getElementById("progressBar");

const hintText =
  document.getElementById("hintText");

const mapIcon =
  document.getElementById("mapIcon");

const dots =
  document.querySelectorAll(".dot");

const chestWrapper =
  document.getElementById("chestWrapper");

const birthdayVideo =
  document.getElementById("birthdayVideo");


// CHANGE SCREENS

function showScreen(screen) {

  document.querySelectorAll(".screen").forEach(item => {
    item.classList.remove("active");
  });

  screen.classList.add("active");

}


// SOUND EFFECT

function playUnlockSound() {

  const AudioContext =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) return;

  const audio = new AudioContext();

  const oscillator = audio.createOscillator();

  const gain = audio.createGain();

  oscillator.connect(gain);

  gain.connect(audio.destination);

  oscillator.type = "sine";

  oscillator.frequency.setValueAtTime(
    523,
    audio.currentTime
  );

  oscillator.frequency.exponentialRampToValueAtTime(
    1046,
    audio.currentTime + 0.25
  );

  gain.gain.setValueAtTime(
    0.15,
    audio.currentTime
  );

  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audio.currentTime + 0.4
  );

  oscillator.start();

  oscillator.stop(audio.currentTime + 0.4);

  oscillator.onended = () => audio.close();

}


// LOAD CURRENT PUZZLE

function loadPuzzle() {

  const puzzle = puzzles[currentLevel];

  puzzleTitle.textContent = puzzle.title;

  levelLabel.textContent = puzzle.label;

  riddleText.innerHTML = puzzle.riddle;

  mapIcon.textContent = puzzle.icon;

  levelCounter.textContent =
    `LEVEL 0${currentLevel + 1} / 03`;

  progressBar.style.width =
    `${(currentLevel / puzzles.length) * 100}%`;

  answerInput.value = "";

  feedback.textContent = "";

  hintText.textContent = "";

  hintUsed = false;

  gameLocked = false;

  submitBtn.disabled = false;

  submitBtn.textContent = "UNLOCK THE CLUE";

  dots.forEach((dot, index) => {

    dot.classList.remove("current", "done");

    if (index < currentLevel) {
      dot.classList.add("done");
    }

    if (index === currentLevel) {
      dot.classList.add("current");
    }

  });

}


// START MISSION

startBtn.addEventListener("click", () => {

  currentLevel = 0;

  gameLocked = false;

  progressBar.style.width = "0%";

  showScreen(gameScreen);

  loadPuzzle();

});


// CHECK ANSWER

function checkAnswer() {

  if (gameLocked) return;

  const userAnswer = answerInput.value
    .trim()
    .toLowerCase()
    .replace(/[.,!?]/g, "")
    .replace(/\s+/g, " ");

  if (!userAnswer) {

    feedback.textContent =
      "⚠️ Explorer, enter an answer first!";

    feedback.style.color = "#f2b66d";

    return;

  }

  const correctAnswer =
    puzzles[currentLevel].answer;

  if (userAnswer === correctAnswer) {

    gameLocked = true;

    playUnlockSound();

    feedback.textContent =
      "🎉 Correct! The clue is unlocked!";

    feedback.style.color = "#8de6a2";

    submitBtn.disabled = true;

    submitBtn.textContent = "CLUE UNLOCKED ✓";

    dots[currentLevel].classList.add("done");

    setTimeout(() => {

      currentLevel++;

      if (currentLevel < puzzles.length) {

        loadPuzzle();

      } else {

        progressBar.style.width = "100%";

        showScreen(successScreen);

      }

    }, 1300);

  } else {

    feedback.textContent =
      "❌ Not quite! Think again, Explorer.";

    feedback.style.color = "#f28d80";

    answerInput.classList.remove("wrong");

    void answerInput.offsetWidth;

    answerInput.classList.add("wrong");

  }

}


// SUBMIT BUTTON

submitBtn.addEventListener("click", checkAnswer);


// ENTER KEY SUPPORT

answerInput.addEventListener("keydown", (event) => {

  if (event.key === "Enter") {

    checkAnswer();

  }

});


// HINT SYSTEM

hintBtn.addEventListener("click", () => {

  if (!hintUsed) {

    hintText.textContent =
      "💡 Hint: " + puzzles[currentLevel].hint;

    hintUsed = true;

  } else {

    hintText.textContent =
      "You've already unlocked this hint. Trust your brain!";

  }

});


// CINEMATIC TREASURE REVEAL

revealBtn.addEventListener("click", () => {

  revealBtn.disabled = true;

  revealBtn.textContent =
    "UNLOCKING YOUR TREASURE...";

  chestWrapper.classList.add("opening");

  setTimeout(() => {

    showScreen(finalScreen);

    birthdayVideo.load();

  }, 1700);

});
