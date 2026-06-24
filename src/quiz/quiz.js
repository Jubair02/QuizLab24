import { DOM } from '../dom/elements.js';
import { state } from '../config/state.js';
import { quizQuestions } from '../../../data/questions.js';
import { shuffle, shuffleOptions } from '../utils/shuffle.js';
import { formatCode } from '../utils/formatter.js';
import { playCorrect, playIncorrect, playClick } from '../audio/audio.js';
import { updateScore } from './score.js';
import { startTimer } from './timer.js';
import { showScreen } from '../screens/screenManager.js';
import { showResults } from '../screens/resultsScreen.js';
import { checkIcon, xIcon } from '../icons/icons.js';

export function startQuiz() {
  const filtered = quizQuestions.filter(q => q.category === state.currentCategory && q.difficulty === state.currentDifficulty);
  
  const topics = {};
  filtered.forEach(q => {
    if (!topics[q.topic]) topics[q.topic] = [];
    topics[q.topic].push(q);
  });
  
  let selectedQuestions = [];
  Object.keys(topics).forEach(topic => {
    const questionsInTopic = topics[topic];
    const randomIndex = Math.floor(Math.random() * questionsInTopic.length);
    selectedQuestions.push(questionsInTopic[randomIndex]);
  });
  
  selectedQuestions = shuffle(selectedQuestions);
  if (selectedQuestions.length > 7) selectedQuestions = selectedQuestions.slice(0, 7);
  
  state.currentQuestions = selectedQuestions.map(shuffleOptions);
  state.currentQuestionIndex = 0;
  state.score = 0;
  state.userAnswers = [];
  DOM.scoreValue.textContent = '0';
  DOM.totalNum.textContent = state.currentQuestions.length;

  showScreen('quiz');
  loadQuestion();
}

export function loadQuestion() {
  const q = state.currentQuestions[state.currentQuestionIndex];
  state.canAnswer = false;
  clearInterval(state.timerInterval);

  DOM.currentNum.textContent = state.currentQuestionIndex + 1;
  const progress = ((state.currentQuestionIndex + 1) / state.currentQuestions.length) * 100;
  DOM.progressFill.style.width = `${progress}%`;

  DOM.nextBtnLabel.textContent = state.currentQuestionIndex === state.currentQuestions.length - 1 ? 'See Results' : 'Next';
  DOM.nextBtn.disabled = true;

  DOM.questionCard.classList.add('fading');

  setTimeout(() => {
    DOM.topicTag.textContent = q.topic;
    DOM.questionText.innerHTML = formatCode(q.question);

    DOM.optionsGrid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option';
      btn.type = 'button';
      btn.dataset.index = i;
      btn.innerHTML = `
        <span class="option-letter">${letters[i]}</span>
        <span class="option-text">${formatCode(opt)}</span>
        <span class="option-icon"></span>
      `;
      btn.addEventListener('click', () => selectOption(i));
      DOM.optionsGrid.appendChild(btn);
    });

    DOM.explanation.classList.remove('show');
    DOM.explanation.innerHTML = '';
    DOM.questionCard.classList.remove('fading');

    startTimer();
    state.canAnswer = true;
  }, 250);
}

export function selectOption(index) {
  if (!state.canAnswer) return;
  state.canAnswer = false;
  clearInterval(state.timerInterval);

  const q = state.currentQuestions[state.currentQuestionIndex];
  const buttons = DOM.optionsGrid.children;
  const isCorrect = index === q.correct;

  state.userAnswers.push({
    topic: q.topic,
    question: q.question,
    options: q.options,
    correctIndex: q.correct,
    selectedIndex: index,
    isCorrect,
    timedOut: false,
    explanation: q.explanation
  });

  if (isCorrect) {
    buttons[index].classList.add('correct');
    buttons[index].querySelector('.option-icon').innerHTML = checkIcon();
    state.score++;
    updateScore();
    playCorrect();
  } else {
    buttons[index].classList.add('incorrect');
    buttons[index].querySelector('.option-icon').innerHTML = xIcon();
    buttons[q.correct].classList.add('correct');
    buttons[q.correct].querySelector('.option-icon').innerHTML = checkIcon();
    playIncorrect();
  }

  Array.from(buttons).forEach(b => b.classList.add('locked'));
  DOM.explanation.innerHTML = formatCode(q.explanation);
  DOM.explanation.classList.add('show');
  setTimeout(() => { DOM.nextBtn.disabled = false; }, 500);
}

export function handleTimeout() {
  if (!state.canAnswer) return;
  state.canAnswer = false;
  const q = state.currentQuestions[state.currentQuestionIndex];
  const buttons = DOM.optionsGrid.children;

  state.userAnswers.push({
    topic: q.topic, question: q.question, options: q.options,
    correctIndex: q.correct, selectedIndex: -1, isCorrect: false,
    timedOut: true, explanation: q.explanation
  });

  buttons[q.correct].classList.add('correct');
  buttons[q.correct].querySelector('.option-icon').innerHTML = checkIcon();
  Array.from(buttons).forEach(b => b.classList.add('locked'));

  DOM.explanation.innerHTML = "<strong style=\"color: var(--red);\">Time's up!</strong> " + formatCode(q.explanation);
  DOM.explanation.classList.add('show');
  playIncorrect();
  setTimeout(() => { DOM.nextBtn.disabled = false; }, 500);
}

// Attach Event Listeners
DOM.nextBtn.addEventListener('click', () => {
  playClick();
  state.currentQuestionIndex++;
  if (state.currentQuestionIndex >= state.currentQuestions.length) {
    showResults();
  } else {
    loadQuestion();
  }
});