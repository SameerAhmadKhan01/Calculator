const screen = document.querySelector(".calculator-screen");
const keys = document.querySelector(".calculator-keys");
let currentInput = "";
let resetNext = false;

keys.addEventListener("click", function (event) {
  if (!event.target.matches("button")) return;
  const key = event.target;
  const value = key.value;

  if (key.classList.contains("operator")) {
    if (currentInput && !/[\+\-\*\/]$/.test(currentInput)) {
      currentInput += value;
      screen.value = currentInput;
      resetNext = false;
    }
  } else if (key.classList.contains("equal-sign")) {
    try {
      currentInput = eval(currentInput).toString();
    } catch {
      currentInput = "Error";
    }
    screen.value = currentInput;
    resetNext = true;
  } else if (key.classList.contains("clear")) {
    currentInput = "";
    screen.value = "";
  } else {
    if (resetNext && !/[\+\-\*\/]/.test(value)) {
      currentInput = "";
      resetNext = false;
    }
    currentInput += value;
    screen.value = currentInput;
  }
});
