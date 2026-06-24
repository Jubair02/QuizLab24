import { DOM } from '../dom/elements.js';
import { state } from '../config/state.js';
import { DIFFICULTIES } from '../config/constants.js';
import { handleTimeout } from './quiz.js';

export function startTimer() {
  clearInterval(state.timerInterval);
  const totalTime = DIFFICULTIES[state.currentDifficulty].time;
  state.timeLeft = totalTime;
  updateTimerDisplay(totalTime);

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay(totalTime);
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      handleTimeout();
    }
  }, 1000);
}

export function updateTimerDisplay(totalTime) {
  const circumference = 2 * Math.PI * 28; // Circle radius = 28px
  const offset = circumference * (1 - state.timeLeft / totalTime);

  DOM.timerRingFill.style.strokeDashoffset = offset;
  DOM.timerText.textContent = state.timeLeft;

  const ratio = state.timeLeft / totalTime;
  if (ratio > 0.5) {
    DOM.timerRingFill.style.stroke = 'var(--teal)';
    DOM.timerText.style.color = 'var(--teal)';
    DOM.timerText.classList.remove('low');
  } else if (ratio > 0.25) {
    DOM.timerRingFill.style.stroke = 'var(--amber)';
    DOM.timerText.style.color = 'var(--amber)';
    DOM.timerText.classList.remove('low');
  } else {
    DOM.timerRingFill.style.stroke = 'var(--red)';
    DOM.timerText.style.color = 'var(--red)';
    DOM.timerText.classList.add('low');
  }
}