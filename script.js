const typingInput = document.getElementById("typingInput");
const paragraphDisplay = document.getElementById("paragraphDisplay");
const restartBtn = document.getElementById("restartBtn");
const timerInput = document.getElementById("timerInput");

const elapsedWpm = document.getElementById("wpm");
const elapsedCpm = document.getElementById("cpm");
const accuracyOutput = document.getElementById("accuracy");
const mistakesOutput = document.getElementById("mistakes");
const timeRemainingOutput = document.getElementById("timeRemaining");

const DEFAULT_TEST_DURATION_MINUTES = 1;
const DEFAULT_TEST_DURATION_SECONDS = DEFAULT_TEST_DURATION_MINUTES * 60;

let paragraph = "";
let timerId = null;
let started = false;
let timeLeft = DEFAULT_TEST_DURATION_SECONDS;
let correctChars = 0;
let totalTypedChars = 0;
let mistakes = 0;
let elapsedSeconds = 0;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function getCustomDuration() {
  const value = Number.parseInt(timerInput.value, 10);
  const minutes = Number.isFinite(value) && value > 0 ? value : DEFAULT_TEST_DURATION_MINUTES;
  return minutes * 60;
}

function pickRandomParagraph() {
  if (typeof window.generateParagraphByTime === "function") {
    return window.generateParagraphByTime(getCustomDuration());
  }

  const localParagraphs = window.paragraphs || [];
  if (!localParagraphs.length) {
    return "A simple paragraph for practice, designed to test typing rhythm, focus, and accuracy throughout the session.";
  }

  const index = Math.floor(Math.random() * localParagraphs.length);
  return localParagraphs[index];
}

function renderParagraph() {
  const typedValue = typingInput.value;
  paragraphDisplay.innerHTML = "";

  paragraph.split("").forEach((char, index) => {
    const span = document.createElement("span");
    const typedChar = typedValue[index];

    if (typedChar == null) {
      if (index === typedValue.length) {
        span.classList.add("current");
      }
      span.textContent = char;
    } else if (typedChar === char) {
      span.classList.add("correct");
      span.textContent = typedChar;
    } else {
      span.classList.add("incorrect");
      span.textContent = typedChar;
    }

    paragraphDisplay.appendChild(span);
  });
}

function updateStats() {
  totalTypedChars = typingInput.value.length;

  correctChars = 0;
  mistakes = 0;

  for (let i = 0; i < totalTypedChars; i += 1) {
    if (typingInput.value[i] === paragraph[i]) {
      correctChars += 1;
    } else {
      mistakes += 1;
    }
  }

  const accuracy = totalTypedChars === 0 ? 100 : Math.round((correctChars / totalTypedChars) * 100);
  const minutesElapsed = Math.max(elapsedSeconds / 60, 1 / 60);
  const wpm = Math.round(correctChars / 5 / minutesElapsed);
  const cpm = Math.round(correctChars / minutesElapsed);

  elapsedWpm.textContent = String(wpm);
  elapsedCpm.textContent = String(cpm);
  accuracyOutput.textContent = `${accuracy}%`;
  mistakesOutput.textContent = String(mistakes);
}

function startTimer() {
  if (timerId !== null) {
    return;
  }

  timerId = window.setInterval(() => {
    elapsedSeconds += 1;
    timeLeft = getCustomDuration() - elapsedSeconds;
    timeRemainingOutput.textContent = formatTime(Math.max(timeLeft, 0));

    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      typingInput.disabled = true;
    }

    updateStats();
  }, 1000);
}

function loadParagraph(nextParagraph) {
  paragraph = nextParagraph;
  typingInput.value = "";
  typingInput.disabled = false;
  typingInput.focus();

  started = false;
  timeLeft = getCustomDuration();
  elapsedSeconds = 0;
  correctChars = 0;
  totalTypedChars = 0;
  mistakes = 0;

  timeRemainingOutput.textContent = formatTime(timeLeft);
  elapsedWpm.textContent = "0";
  elapsedCpm.textContent = "0";
  accuracyOutput.textContent = "100%";
  mistakesOutput.textContent = "0";

  typingInput.maxLength = paragraph.length;
  renderParagraph();
}

function resetTest() {
  clearInterval(timerId);
  timerId = null;
  loadParagraph(pickRandomParagraph());
}

typingInput.addEventListener("input", () => {
  if (!started) {
    started = true;
    startTimer();
  }

  if (typingInput.value.length > paragraph.length) {
    typingInput.value = typingInput.value.slice(0, paragraph.length);
  }

  renderParagraph();
  updateStats();
});

restartBtn.addEventListener("click", resetTest);
timerInput.addEventListener("change", resetTest);

resetTest();
