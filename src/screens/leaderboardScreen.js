import { DOM } from '../dom/elements.js';
import { state } from '../config/state.js';
import { CATEGORIES, DIFFICULTIES } from '../config/constants.js';
import { getTopEntries } from '../storage/leaderboard.js';
import { escapeHtml, formatDate } from '../utils/formatter.js';
import { playClick } from '../audio/audio.js';
import { showScreen } from './screenManager.js';

let currentFilter = 'all';

export function renderLeaderboard() {
  const entries = getTopEntries(currentFilter, 10);
  if (entries.length === 0) {
    DOM.leaderboardList.innerHTML = '<div class="lb-empty">No scores yet. Be the first to make the leaderboard!</div>';
    return;
  }
  DOM.leaderboardList.innerHTML = '';
  entries.forEach((entry, i) => {
    const row = document.createElement('div');
    row.className = `lb-entry rank-${i + 1}`;
    row.style.animationDelay = `${i * 0.04}s`;
    const catClass = `lb-cat-${entry.category}`;
    row.innerHTML = `
      <div class="lb-rank">${i + 1}</div>
      <div class="lb-info">
        <div class="lb-name">${escapeHtml(entry.name)}</div>
        <div class="lb-meta">
          <span class="lb-cat ${catClass}">${CATEGORIES[entry.category].name}</span> · <span>${DIFFICULTIES[entry.difficulty].name}</span>
        </div>
      </div>
      <div class="lb-score">
        <div class="lb-score-value">${entry.score}/${entry.total}</div>
        <div class="lb-score-pct">${entry.percentage}%</div>
      </div>
      <div class="lb-date">${formatDate(entry.date)}</div>
    `;
    DOM.leaderboardList.appendChild(row);
  });
}

DOM.filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    playClick();
    DOM.filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderLeaderboard();
  });
});

DOM.leaderboardBackBtn.addEventListener('click', () => {
  playClick();
  showScreen(state.previousScreen === 'leaderboard' ? 'start' : state.previousScreen);
});