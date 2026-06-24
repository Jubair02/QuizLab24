import { DOM } from '../dom/elements.js';
import { state } from '../config/state.js';
import { formatCode } from '../utils/formatter.js';
import { checkIcon, xIcon, clockIcon } from '../icons/icons.js';
import { playClick } from '../audio/audio.js';
import { showScreen } from './screenManager.js';

export function renderReview() {
  const total = state.userAnswers.length;
  const correct = state.userAnswers.filter(a => a.isCorrect).length;
  const percentage = Math.round((correct / total) * 100);

  DOM.reviewSummary.innerHTML = `You answered <strong>${correct}</strong> out of <strong>${total}</strong> correctly (<strong>${percentage}%</strong>).`;
  const letters = ['A', 'B', 'C', 'D'];
  DOM.reviewList.innerHTML = '';

  state.userAnswers.forEach((ans, i) => {
    const item = document.createElement('div');
    item.className = 'review-item';
    item.style.animationDelay = `${i * 0.05}s`;

    let statusClass, statusIcon, statusLabel;
    if (ans.timedOut) { statusClass = 'review-status-timeout'; statusIcon = clockIcon(); statusLabel = "Time's Up"; }
    else if (ans.isCorrect) { statusClass = 'review-status-correct'; statusIcon = checkIcon(); statusLabel = 'Correct'; }
    else { statusClass = 'review-status-incorrect'; statusIcon = xIcon(); statusLabel = 'Incorrect'; }

    let optionsHTML = '';
    ans.options.forEach((opt, idx) => {
      const isCorrectOpt = idx === ans.correctIndex;
      const isSelectedOpt = idx === ans.selectedIndex;
      let classes = 'review-option';
      if (isCorrectOpt) classes += ' ro-correct';
      if (isSelectedOpt && !isCorrectOpt) classes += ' ro-incorrect';
      if (isSelectedOpt) classes += ' ro-selected';

      let badge = '';
      if (isCorrectOpt && isSelectedOpt) badge = '<span class="ro-badge">Your answer · Correct</span>';
      else if (isCorrectOpt) badge = '<span class="ro-badge">Correct answer</span>';
      else if (isSelectedOpt) badge = '<span class="ro-badge">Your answer</span>';

      optionsHTML += `<div class="${classes}"><span class="ro-letter">${letters[idx]}</span><span class="ro-text">${formatCode(opt)}</span>${badge}</div>`;
    });

    const timeoutNote = ans.timedOut ? '<div class="review-timeout-note">You did not answer in time.</div>' : '';

    item.innerHTML = `
      <div class="review-item-header">
        <div class="review-status ${statusClass}">${statusIcon} ${statusLabel}</div>
        <div class="review-topic">${ans.topic}</div>
        <div class="review-q-num">Question ${i + 1} of ${total}</div>
      </div>
      <div class="review-question">${formatCode(ans.question)}</div>
      ${timeoutNote}
      <div class="review-options">${optionsHTML}</div>
      <div class="review-explanation">${formatCode(ans.explanation)}</div>
    `;
    DOM.reviewList.appendChild(item);
  });
}

DOM.reviewAnswersBtn.addEventListener('click', () => {
  playClick();
  renderReview();
  showScreen('review');
});

DOM.backToResultsBtn.addEventListener('click', () => {
  playClick();
  showScreen('results');
});