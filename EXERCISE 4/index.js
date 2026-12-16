// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;
let chancesRemaining = 3;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPasserord);

const instructionLabel = document.getElementById("instructionLabel");

// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  // You can use this function to dispaly the Game view
  hide(lostView);
  hide(wonView);
  show(passwordView);
  passwordInput.value = "";
  instructionLabel.textContent =
    "Enter your code (You can try " + chancesRemaining + " times only !)";
}

function showWin() {
  // You can use this function to dispaly the Win View
  hide(passwordView);
  hide(lostView);
  show(wonView);
}

function showLost() {
  // You can use this function to dispaly the Lost View
  hide(passwordView);
  hide(wonView);
  show(lostView);
  if (chancesRemaining > 0) {
    show(tryAgainButton);
    tryAgainButton.textContent =
      "Try again ! (" + chancesRemaining + " chances left)";
  } else {
    hide(tryAgainButton);
  }
}

function handleCheck() {
  // Manage your logic when the button is pressed
  const enteredCode = Number(passwordInput.value);
  if (passwordInput.value !== "" && enteredCode === SECRET_CODE) {
    showWin();
  } else {
    chancesRemaining -= 1;
    showLost();
  }
}

function handleEnterPasserord(event) {
  if (event.key === "Enter") {
    handleCheck();
  }
}

// MAIN   ---------------------------------------------------------
showGame();

 