//ask deepseek what to change/add so that i can see debounce count
//in real time no depending on if i clicked
function debounce(func, delay = 300) {
  let timeoutId;
  let delayP = delay;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delayP);
  };
}
function throttle(func, delay = 300) {
  let calledAt = 0;
  let timeoutId;
  return function (...args) {
    const now = Date.now();
    const timeSinceLastCall = now - calledAt;
    // If enough time has passed since last call, execute immediately
    if (timeSinceLastCall >= delay) {
      calledAt = now;
      func.apply(this, args);
    } else {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        calledAt = Date.now();
        func.apply(this, args);
      }, delay - timeSinceLastCall);
    }
  };
}
const clickBtn = document.querySelector(".click-btn");
const resetBtn = document.querySelector(".reset-btn");
const regular = document.querySelector(".regular");
const debounced = document.querySelector(".debounced");
const throttled = document.querySelector(".throttled");
const slider = document.getElementById("delaySlider");
const delayValue = document.getElementById("delayValue");
let regularClickCount = 0;
let debouncedClickCount = 0;
let throttledClickCount = 0;
let currentDelay = 300;
let debouncedClick = debounce(() => {
  debouncedClickCount++;
  updateDisplay();
});
let throttledClick = throttle(() => {
  throttledClickCount++;
  updateDisplay();
});
function updateDisplay() {
  regular.textContent = regularClickCount;
  debounced.textContent = debouncedClickCount;
  throttled.textContent = throttledClickCount;
}
clickBtn.addEventListener("click", onClickAll);
slider.addEventListener("input", onSlideAll);
resetBtn.addEventListener("click", onResetAll);
function onResetAll() {
  // Reset counters
  regularClickCount = 0;
  debouncedClickCount = 0;
  throttledClickCount = 0;

  // Recreate the functions to clear any pending timeouts
  debouncedClick = debounce(() => {
    debouncedClickCount++;
    updateDisplay();
  }, currentDelay);

  throttledClick = throttle(() => {
    throttledClickCount++;
    updateDisplay();
  }, currentDelay);

  updateDisplay();
}
function onSlideAll(e) {
  currentDelay = parseInt(e.target.value);
  debouncedClick = debounce(() => {
    debouncedClickCount++;
    updateDisplay();
  }, currentDelay);
  throttledClick = throttle(() => {
    throttledClickCount++;
    updateDisplay();
  }, currentDelay);
  delayValue.textContent = currentDelay;
}
function onClickAll() {
  regularClickCount++;
  debouncedClick();
  throttledClick();
  updateDisplay();
}
