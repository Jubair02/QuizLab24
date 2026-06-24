import { DOM } from '../dom/elements.js';
import { state } from '../config/state.js';
import { getPersonalBest } from '../storage/leaderboard.js';
import { playClick } from '../audio/audio.js';
import { startQuiz } from '../quiz/quiz.js';
import { showScreen } from './screenManager.js';
import { renderLeaderboard } from './leaderboardScreen.js';

export function updatePersonalBest() {
  if (state.currentCategory && state.currentDifficulty) {
    const best = getPersonalBest(state.currentCategory, state.currentDifficulty);
    DOM.pbValue.textContent = best ? `${best.score}/${best.total} (${best.percentage}%)` : 'No attempts yet';
    DOM.personalBest.style.display = 'flex';
  } else {
    DOM.personalBest.style.display = 'none';
  }
}

function checkStartReady() {
  DOM.startBtn.disabled = !(state.currentCategory && state.currentDifficulty);
  updatePersonalBest();
}

export function initStartScreen() {
  DOM.catCards.forEach(card => {
    card.addEventListener('click', () => {
      DOM.catCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.currentCategory = card.dataset.category;
      playClick();
      checkStartReady();
    });
  });

  DOM.diffCards.forEach(card => {
    card.addEventListener('click', () => {
      DOM.diffCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.currentDifficulty = card.dataset.difficulty;
      playClick();
      checkStartReady();
    });
  });

  DOM.startBtn.addEventListener('click', () => {
    if (!state.currentCategory || !state.currentDifficulty) return;
    startQuiz();
  });

  DOM.viewLeaderboardStart.addEventListener('click', () => {
    showScreen('leaderboard');
    renderLeaderboard();
  });
}