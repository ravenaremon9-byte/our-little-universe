const correctPassword = "7102026";

let hintCount = 0;

const hints = [
  "Think about the day everything changed...",
  "It's a day we'll always remember.",
  "A date that turned our story into something more."
];

function checkPassword() {
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");
  const hintText = document.getElementById("hintText");

  if (password === correctPassword) {
    message.textContent = "You found your way in... ♡";
    hintText.textContent = "";

    document.getElementById("envelope").hidden = false;

    document.getElementById("envelope").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    document.getElementById("password").disabled = true;
    document.getElementById("enterButton").disabled = true;

  } else {
    message.textContent = "Not quite... Try again ♡";
  }
}

function showHint() {
  const hintText = document.getElementById("hintText");

  if (hintCount < hints.length) {
    hintText.textContent = hints[hintCount];
    hintCount++;
  } else {
    hintText.textContent = "That's all the hints for now ♡";
  }
}

// OPEN THE ENVELOPE
document.getElementById("openEnvelope").addEventListener("click", function () {
  document.getElementById("letterEnvelope").classList.add("open");

  this.disabled = true;
  this.textContent = "OPENED ♡";

  setTimeout(function () {
    document.getElementById("nextToGame").hidden = false;
  }, 1500);
});

// SMOOTH TRANSITION TO THE GAME
document.getElementById("nextToGame").addEventListener("click", function () {
  const scrapbook = document.querySelector(".scrapbook");
  const gameIntro = document.getElementById("gameIntro");

  scrapbook.animate(
    [
      { opacity: 1 },
      { opacity: 0 }
    ],
    {
      duration: 1200,
      easing: "ease-in-out",
      fill: "forwards"
    }
  ).onfinish = function () {

    scrapbook.hidden = true;
    gameIntro.hidden = false;

    gameIntro.animate(
      [
        { opacity: 0 },
        { opacity: 1 }
      ],
      {
        duration: 1500,
        easing: "ease-in-out",
        fill: "forwards"
      }
    );

    window.scrollTo(0, 0);
  };
});
// START THE GAME WITH FADE TRANSITION
document.getElementById("startGame").addEventListener("click", function () {
  const gameIntro = document.getElementById("gameIntro");
  const gameScene = document.getElementById("gameScene");

  gameIntro.animate(
    [
      { opacity: 1 },
      { opacity: 0 }
    ],
    {
      duration: 1000,
      easing: "ease-in-out",
      fill: "forwards"
    }
  ).onfinish = function () {
    gameIntro.hidden = true;
    gameScene.hidden = false;

    gameScene.animate(
      [
        { opacity: 0 },
        { opacity: 1 }
      ],
      {
        duration: 1500,
        easing: "ease-in-out",
        fill: "forwards"
      }
    );

    window.scrollTo(0, 0);
  };
});
// START LEVEL WITH FADE TRANSITION

document.getElementById("startLevel").addEventListener("click", function () {
  const startButton = document.getElementById("startLevel");
  const questionCard = document.querySelector(".question-card");
  const gameHeader = document.querySelector(".game-header");
  const missionProgress = document.querySelector(".mission-progress");

  startButton.classList.add("hide-start");

  setTimeout(function () {
    startButton.hidden = true;
    questionCard.classList.add("show-question");
    gameHeader.classList.add("show-ui");
    missionProgress.classList.add("show-ui");
  }, 500);
});
// FIRST QUESTION ANSWERS

const answerButtons = document.querySelectorAll(".answer-option");
const answerMessage = document.getElementById("answerMessage");

answerButtons.forEach(function (button) {
  button.addEventListener("click", function () {

    const selectedAnswer = this.textContent.trim();

    if (selectedAnswer === "B. 25 MINUTES") {
      answerMessage.textContent = "CORRECT! YOU REMEMBER ♡";
      answerMessage.hidden = false;
      answerMessage.style.color = "#b8ffd0";

      answerButtons.forEach(function (option) {
        option.disabled = true;
      });

    } else {
      answerMessage.textContent = "THINK HARDER, JOJO!";
      answerMessage.hidden = false;
      answerMessage.style.color = "#ffd0d0";
    }

  });
});
