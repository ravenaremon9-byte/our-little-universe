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

  scrapbook.classList.add("page-fade-out");

  setTimeout(function () {
    scrapbook.hidden = true;

    gameIntro.hidden = false;
    gameIntro.classList.remove("page-fade-in");

    void gameIntro.offsetWidth;

    gameIntro.classList.add("page-fade-in");

    window.scrollTo(0, 0);
  }, 1200);
});
