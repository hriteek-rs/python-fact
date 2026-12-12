const picker = document.getElementById("numberPicker");
const numberValue = document.getElementById("numberValue");
const equation = document.getElementById("equation");
const result = document.getElementById("result");
const track = document.getElementById("numberTrack");
const stepText = document.getElementById("stepText");
const stepCounter = document.getElementById("stepCounter");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const playButton = document.getElementById("playButton");
const resetButton = document.getElementById("resetButton");

let n = Number(picker.value);
let step = 0;
let timer = null;

function factorial(value) {
  let answer = 1;
  for (let i = 1; i <= value; i++) answer *= i;
  return answer;
}

function factorsFor(value) {
  return value === 0 ? [] : Array.from({ length: value }, (_, index) => value - index);
}

function render() {
  const factors = factorsFor(n);
  const completed = Math.min(step, factors.length);
  numberValue.value = String(n);
  numberValue.textContent = String(n);
  equation.textContent = n === 0 ? "0! = 1" : `${n}! = ${factors.join(" × ")}`;
  result.textContent = completed === 0 && n !== 0 ? "1" : String(factors.slice(0, completed).reduce((a, b) => a * b, 1));
  track.innerHTML = "";

  if (n === 0) {
    const chip = document.createElement("span");
    chip.className = "factor-chip zero";
    chip.textContent = "0!";
    track.appendChild(chip);
    stepText.textContent = "There are no positive integers to multiply. The product of no factors is defined as 1, so 0! = 1.";
    stepCounter.textContent = "Special case";
  } else {
    factors.forEach((factor, index) => {
      if (index > 0) {
        const multiply = document.createElement("span");
        multiply.className = "multiply";
        multiply.textContent = "×";
        track.appendChild(multiply);
      }
      const chip = document.createElement("span");
      chip.className = `factor-chip${index < completed ? " done" : ""}`;
      chip.textContent = String(factor);
      track.appendChild(chip);
    });

    if (completed === 0) {
      stepText.textContent = "Start with fact = 1. Press Next to multiply by the first factor.";
    } else if (completed < factors.length) {
      const used = factors.slice(0, completed);
      const next = factors[completed];
      const product = used.reduce((a, b) => a * b, 1);
      stepText.textContent = `${used.join(" × ")} = ${product}. Next, multiply the running product by ${next}.`;
    } else {
      stepText.textContent = `All factors have been multiplied. ${n}! = ${factorial(n)}.`;
    }
    stepCounter.textContent = `Step ${completed} of ${factors.length}`;
  }

  prevButton.disabled = step <= 0 || n === 0;
  nextButton.disabled = step >= factors.length || n === 0;
  playButton.disabled = n === 0;
  nextButton.textContent = step >= factors.length ? "Completed" : "Next step →";
}

function stopPlayback() {
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
  }
  playButton.textContent = "▶ Auto play";
}

function reset() {
  stopPlayback();
  step = 0;
  render();
}

picker.addEventListener("input", () => {
  stopPlayback();
  n = Number(picker.value);
  step = 0;
  render();
});

nextButton.addEventListener("click", () => {
  stopPlayback();
  if (step < n) step++;
  render();
});

prevButton.addEventListener("click", () => {
  stopPlayback();
  if (step > 0) step--;
  render();
});

resetButton.addEventListener("click", reset);

playButton.addEventListener("click", () => {
  if (timer !== null) {
    stopPlayback();
    return;
  }
  if (step >= n) step = 0;
  render();
  playButton.textContent = "Ⅱ Pause";
  timer = window.setInterval(() => {
    if (step < n) {
      step++;
      render();
    } else {
      stopPlayback();
      render();
    }
  }, 850);
});

render();
