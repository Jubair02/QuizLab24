import { DOM } from '../dom/elements.js';
import { state } from '../config/state.js';

export function updateScore() {
  DOM.scoreValue.textContent = state.score;
  DOM.scoreValue.classList.remove('pulse');
  void DOM.scoreValue.offsetWidth; // Trigger reflow
  DOM.scoreValue.classList.add('pulse');
}