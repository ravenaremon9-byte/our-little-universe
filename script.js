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

    // We'll add the envelope reveal here next.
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
document.getElementById("openEnvelope").addEventListener("click", function () {
  document.getElementById("letterEnvelope").classList.add("open");

  this.disabled = true;
  this.textContent = "OPENED ♡";

  setTimeout(function () {
    document.getElementById("nextToGame").hidden = false;
  }, 1500);
});

document.getElementById("nextToGame").addEventListener("click", function () {
  const envelope = document.getElementById("envelope");
  const gameIntro = document.getElementById("gameIntro");

  envelope.classList.add("fade-out");

  setTimeout(function () {
    envelope.hidden = true;
    gameIntro.hidden = false;
    gameIntro.classList.add("fade-in");

    gameIntro.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 700);
});
