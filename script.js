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
// ALL THREE GAME LEVELS

const levels = [
  {
    category: "FIRST MEMORY",
    title: "OUR FIRST CALL",
    question: "How long was our very first call?",
    answers: [
      "A. 15 MINUTES",
      "B. 25 MINUTES",
      "C. 35 MINUTES",
      "D. 45 MINUTES"
    ],
    correct: "B. 25 MINUTES"
  },
  {
    category: "FIRST HOUR",
    title: "OUR FIRST HOUR",
    question: "When was the first time we talked for a whole hour?",
    answers: [
      "A. 12/9",
      "B. 22/9",
      "C. 02/10",
      "D. 07/10"
    ],
    correct: "B. 22/9"
  },
  {
    category: "FIRST TIME TOGETHER",
    title: "OUR FIRST TIME TOGETHER",
    question: "Where was the first place we went together, just the two of us?",
    answers: [
      "A. THE MALL",
      "B. THE UNIVERSITY",
      "C. A CAFE",
      "D. THE PARK"
    ],
    correct: "B. THE UNIVERSITY"
  }
];

let currentLevel = 0;

const questionCard = document.querySelector(".question-card");
const questionCategory = document.querySelector(".question-category");
const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const answerMessage = document.getElementById("answerMessage");
const levelNumber = document.getElementById("levelNumber");
const progressFill = document.getElementById("progressFill");

function loadLevel() {
  const level = levels[currentLevel];

  questionCategory.textContent = level.category;
  questionTitle.textContent = level.title;
  questionText.textContent = level.question;

  levelNumber.textContent =
    `LEVEL 0${currentLevel + 1} / 03`;

  answerOptions.innerHTML = "";

  level.answers.forEach(function (answer) {
    const button = document.createElement("button");

    button.className = "answer-option";
    button.textContent = answer;

    answerOptions.appendChild(button);
  });

  answerMessage.hidden = true;
  answerMessage.textContent = "";

  const oldNextButton = document.getElementById("nextLevelButton");

  if (oldNextButton) {
    oldNextButton.remove();
  }
}

answerOptions.addEventListener("click", function (event) {
  const button = event.target.closest(".answer-option");

  if (!button || button.disabled) return;

  const selectedAnswer = button.textContent.trim();
  const level = levels[currentLevel];

  if (selectedAnswer === level.correct) {

    answerMessage.textContent = "CORRECT! YOU REMEMBER ♡";
    answerMessage.style.color = "#b8ffd0";
    answerMessage.hidden = false;

    answerOptions.querySelectorAll("button").forEach(function (option) {
      option.disabled = true;
    });

    progressFill.style.width =
      `${((currentLevel + 1) / levels.length) * 100}%`;

    if (currentLevel < levels.length - 1) {

      const nextButton = document.createElement("button");

      nextButton.id = "nextLevelButton";
      nextButton.className = "answer-option";
      nextButton.textContent = "NEXT LEVEL →";

      answerMessage.appendChild(nextButton);

      nextButton.addEventListener("click", function () {

        questionCard.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: 500, fill: "forwards" }
        ).onfinish = function () {

          currentLevel++;
          loadLevel();

          questionCard.animate(
            [{ opacity: 0 }, { opacity: 1 }],
            { duration: 700, fill: "forwards" }
          );
        };
      });

   } else {
      answerMessage.textContent = "CORRECT! YOU REMEMBER ♡";

      const finishButton = document.createElement("button");
      finishButton.id = "finishGame";
      finishButton.className = "answer-option";
      finishButton.textContent = "FINISH GAME";

      answerMessage.appendChild(finishButton);
    }

  } else {

    answerMessage.textContent = "THINK HARDER, JOJO!";
    answerMessage.style.color = "#ffd0d0";
    answerMessage.hidden = false;
  }
});
// FINISH THE GAME
answerMessage.addEventListener("click", function (event) {
  if (event.target.id !== "finishGame") return;

  const questionCard = document.querySelector(".question-card");
  const gameHeader = document.querySelector(".game-header");
  const missionProgress = document.querySelector(".mission-progress");
  const winScreen = document.getElementById("winScreen");

  const elementsToHide = [
    questionCard,
    gameHeader,
    missionProgress
  ];

  Promise.all(
    elementsToHide.map(function (element) {
      return new Promise(function (resolve) {
        element.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: 800, easing: "ease-in-out", fill: "forwards" }
        ).onfinish = function () {
          element.hidden = true;
          resolve();
        };
      });
    })
  ).then(function () {
    winScreen.hidden = false;

    winScreen.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 1200, easing: "ease-in-out" }
    );
  });
});

// GO TO YOUR SURPRISE
document.getElementById("goToSurprise").addEventListener("click", function () {
  const gameScene = document.getElementById("gameScene");
  const surpriseScene = document.getElementById("surpriseScene");

  gameScene.animate(
    [{ opacity: 1 }, { opacity: 0 }],
    {
      duration: 1000,
      easing: "ease-in-out",
      fill: "forwards"
    }
  ).onfinish = function () {
    gameScene.hidden = true;
    gameScene.style.opacity = "";

    surpriseScene.hidden = false;

    surpriseScene.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      {
        duration: 1200,
        easing: "ease-in-out"
      }
    );
  };
});
