import { DOM, $ } from './dom/elements.js';
import { state } from './config/state.js';
import { initThemeAndSound } from './theme/theme.js';
import { initStartScreen, updatePersonalBest } from './screens/startScreen.js';
import { showScreen } from './screens/screenManager.js';
import { renderLeaderboard } from './screens/leaderboardScreen.js';
import { startQuiz, selectOption } from './quiz/quiz.js';
import { initAudio, playClick } from './audio/audio.js';
import { registerServiceWorker } from './pwa/serviceWorker.js';

// Initialize core features
initThemeAndSound();
initStartScreen();
registerServiceWorker();

// Global Event Listeners
DOM.restartBtn.addEventListener('click', () => {
  playClick();
  startQuiz();
});

DOM.changeDifficultyBtn.addEventListener('click', () => {
  playClick();
  showScreen('start');
  updatePersonalBest();
});

DOM.viewLeaderboardResults.addEventListener('click', () => {
  playClick();
  showScreen('leaderboard');
  renderLeaderboard();
});

// Audio initialization needs user interaction context
document.addEventListener('click', function initOnFirstClick() {
  initAudio();
  document.removeEventListener('click', initOnFirstClick);
}, { once: true });

// Confetti responsive resize
window.addEventListener('resize', () => {
  const canvas = $('confettiCanvas');
  if (canvas && canvas.classList.contains('active')) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});

// Keyboard Accessibility during Quiz
document.addEventListener('keydown', (e) => {
  if (state.currentScreen === 'quiz' && ['1', '2', '3', '4'].includes(e.key) && state.canAnswer) {
    const idx = parseInt(e.key, 10) - 1;
    if (idx < state.currentQuestions[state.currentQuestionIndex].options.length) {
      selectOption(idx);
    }
  } else if (state.currentScreen === 'quiz' && e.key === 'Enter' && !DOM.nextBtn.disabled) {
    e.preventDefault();
    DOM.nextBtn.click();
  }
});