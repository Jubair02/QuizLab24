import { DOM } from '../dom/elements.js';
import { state } from '../config/state.js';
import { CATEGORIES, DIFFICULTIES } from '../config/constants.js';
import { getPersonalBest, saveLeaderboardEntry } from '../storage/leaderboard.js';
import { showScreen } from './screenManager.js';
import { animateNumber } from '../utils/helpers.js';
import { playComplete } from '../audio/audio.js';
import { launchConfetti } from '../animations/confetti.js';

export function showResults() {
  const total = state.currentQuestions.length;
  const percentage = Math.round((state.score / total) * 100);
  const best = getPersonalBest(state.currentCategory, state.currentDifficulty);
  const previousBest = best ? best.percentage : 0;
  const isNewBest = percentage > previousBest;

  let perfLabel, message;
  if (percentage >= 90) { perfLabel = 'Outstanding'; message = 'JavaScript mastery at work. Truly exceptional.'; }
  else if (percentage >= 80) { perfLabel = 'Excellent'; message = 'You clearly know your stuff. Great job!'; }
  else if (percentage >= 70) { perfLabel = 'Good'; message = 'Solid understanding shown. A little more practice and you are there.'; }
  else if (percentage >= 50) { perfLabel = 'Fair'; message = 'Getting there — review the explanations and try again.'; }
  else { perfLabel = 'Needs Improvement'; message = 'Keep practicing. Every expert started here.'; }

  DOM.resultTotal.textContent = total; 
  DOM.resultPercentage.textContent = percentage + '%';
  DOM.resultPerformance.textContent = perfLabel;
  DOM.resultMessage.textContent = message;
  DOM.statCategory.textContent = CATEGORIES[state.currentCategory].name;
  DOM.statDifficulty.textContent = DIFFICULTIES[state.currentDifficulty].name;
  DOM.statBest.textContent = previousBest > 0 ? previousBest + '%' : '—';

  const playerName = (DOM.nameInput.value.trim() || 'Anonymous').slice(0, 16);
  saveLeaderboardEntry({
    name: playerName, category: state.currentCategory, difficulty: state.currentDifficulty,
    score: state.score, total, percentage, date: new Date().toISOString()
  });

  DOM.newBestBanner.classList.toggle('show', isNewBest);
  showScreen('results');
  animateNumber(DOM.resultScore, 0, state.score, 1000);
  playComplete();

  if (percentage > 80) {
    setTimeout(() => launchConfetti(), 400);
  }
}