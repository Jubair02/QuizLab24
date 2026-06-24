// /**
//  * script.js — JS Quiz Lab Application Logic
//  *
//  * Modular sections:
//  *   1.  Config & Constants
//  *   2.  State
//  *   3.  DOM References
//  *   4.  Utilities (shuffle, formatCode, etc.)
//  *   5.  Audio Engine (Web Audio API sound effects)
//  *   6.  Theme Management (dark / light toggle)
//  *   7.  Storage (leaderboard + personal best via localStorage)
//  *   8.  Screen Management
//  *   9.  Start Screen (category + difficulty + name selection)
//  *   10. Quiz Flow (load question, select option, next, timeout)
//  *   11. Timer
//  *   12. Score
//  *   13. Results (percentage, performance message, confetti)
//  *   14. Review Screen (detailed answer review)
//  *   15. Leaderboard Screen (filterable top scores)
//  *   16. Confetti Animation (canvas particle system)
//  *   17. Keyboard Support
//  *   18. Icons (SVG strings)
//  *   19. Initialization
//  */

// // ==================== 1. CONFIG ====================
// const DIFFICULTIES = {
//   easy:   { name: 'Easy',   time: 20 },
//   medium: { name: 'Medium', time: 25 },
//   hard:   { name: 'Hard',   time: 30 }
// };

// const CATEGORIES = {
//   javascript: { name: 'JavaScript', short: 'JS' },
//   react:      { name: 'React',      short: 'Re' },
//   node:       { name: 'Node.js',    short: 'Nd' }
// };

// const LEADERBOARD_KEY = 'jsQuizLabLeaderboard';
// const THEME_KEY = 'jsQuizLabTheme';
// const SOUND_KEY = 'jsQuizLabSound';

// // ==================== 2. STATE ====================
// let currentCategory = null;
// let currentDifficulty = null;
// let currentQuestions = [];
// let currentQuestionIndex = 0;
// let score = 0;
// let canAnswer = false;
// let timerInterval = null;
// let timeLeft = 0;
// let currentScreen = 'start';
// let previousScreen = 'start';
// let userAnswers = [];

// // ==================== 3. DOM REFERENCES ====================
// const $ = (id) => document.getElementById(id);

// const startScreen = $('startScreen');
// const quizScreen = $('quizScreen');
// const resultsScreen = $('resultsScreen');
// const reviewScreen = $('reviewScreen');
// const leaderboardScreen = $('leaderboardScreen');

// const nameInput = $('nameInput');
// const catCards = document.querySelectorAll('.cat-card');
// const diffCards = document.querySelectorAll('.diff-card');
// const startBtn = $('startBtn');
// const personalBest = $('personalBest');
// const pbValue = $('pbValue');
// const viewLeaderboardStart = $('viewLeaderboardStart');

// const topicTag = $('topicTag');
// const currentNum = $('currentNum');
// const totalNum = $('totalNum');
// const timerText = $('timerText');
// const timerRingFill = document.querySelector('.timer-ring-fill');
// const progressFill = $('progressFill');
// const questionCard = $('questionCard');
// const questionText = $('questionText');
// const optionsGrid = $('optionsGrid');
// const explanation = $('explanation');
// const scoreValue = $('scoreValue');
// const nextBtn = $('nextBtn');
// const nextBtnLabel = $('nextBtnLabel');

// const resultPercentage = $('resultPercentage');
// const resultPerformance = $('resultPerformance');
// const resultScore = $('resultScore');
// const resultTotal = $('resultTotal');
// const resultMessage = $('resultMessage');
// const newBestBanner = $('newBestBanner');
// const statCategory = $('statCategory');
// const statDifficulty = $('statDifficulty');
// const statBest = $('statBest');
// const reviewAnswersBtn = $('reviewAnswersBtn');
// const viewLeaderboardResults = $('viewLeaderboardResults');
// const changeDifficultyBtn = $('changeDifficultyBtn');
// const restartBtn = $('restartBtn');

// const reviewList = $('reviewList');
// const reviewSummary = $('reviewSummary');
// const backToResultsBtn = $('backToResultsBtn');

// const leaderboardList = $('leaderboardList');
// const leaderboardBackBtn = $('leaderboardBackBtn');
// const filterBtns = document.querySelectorAll('.filter-btn');
// let currentFilter = 'all';

// const themeToggle = $('themeToggle');
// const soundToggle = $('soundToggle');
// const iconSoundOn = document.querySelector('.icon-sound-on');
// const iconSoundOff = document.querySelector('.icon-sound-off');
// const iconMoon = document.querySelector('.icon-moon');
// const iconSun = document.querySelector('.icon-sun');

// // ==================== 4. UTILITIES ====================

// function shuffle(array) {
//   const arr = [...array];
//   for (let i = arr.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [arr[i], arr[j]] = [arr[j], arr[i]];
//   }
//   return arr;
// }

// function shuffleOptions(question) {
//   const indexed = question.options.map((opt, i) => ({ opt, isCorrect: i === question.correct }));
//   const shuffled = shuffle(indexed);
//   return {
//     ...question,
//     options: shuffled.map(o => o.opt),
//     correct: shuffled.findIndex(o => o.isCorrect)
//   };
// }

// function formatCode(text) {
//   const escaped = text
//     .replace(/&/g, '&amp;')
//     .replace(/</g, '&lt;')
//     .replace(/>/g, '&gt;');
//   return escaped
//     .replace(/`([^`]+)`/g, '<code>$1</code>')
//     .replace(/\n/g, '<br>');
// }

// function formatDate(isoString) {
//   const d = new Date(isoString);
//   return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
// }

// // ==================== 5. AUDIO ENGINE ====================

// let audioCtx;
// let soundEnabled = localStorage.getItem(SOUND_KEY) !== "false";

// function initAudio() {
//   if (!audioCtx) {
//     try {
//       audioCtx = new (AudioContext || webkitAudioContext)();
//     } catch {
//       console.warn("Web Audio API not supported.");
//     }
//   }

//   if (audioCtx?.state === "suspended") audioCtx.resume();
// }

// function playTone(freq, duration, type = "sine", volume = 0.1, delay = 0) {
//   if (!soundEnabled || !audioCtx) return;

//   const osc = audioCtx.createOscillator();
//   const gain = audioCtx.createGain();
//   const start = audioCtx.currentTime + delay;

//   osc.type = type;
//   osc.frequency.value = freq;

//   gain.gain.setValueAtTime(volume, start);
//   gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

//   osc.connect(gain);
//   gain.connect(audioCtx.destination);

//   osc.start(start);
//   osc.stop(start + duration);
// }

// function playSound(notes) {
//   initAudio();
//   notes.forEach(args => playTone(...args));
// }

// const playCorrect = () =>
//   playSound([
//     [523.25, 0.1, "sine", 0.12, 0],
//     [659.25, 0.1, "sine", 0.12, 0.1],
//     [783.99, 0.2, "sine", 0.12, 0.2]
//   ]);

// const playIncorrect = () =>
//   playSound([
//     [196, 0.15, "sawtooth", 0.08, 0],
//     [146.83, 0.3, "sawtooth", 0.08, 0.15]
//   ]);

// const playClick = () =>
//   playSound([[800, 0.03, "sine", 0.04, 0]]);

// const playComplete = () =>
//   playSound([
//     [523.25, 0.12, "sine", 0.1, 0],
//     [659.25, 0.12, "sine", 0.1, 0.12],
//     [783.99, 0.12, "sine", 0.1, 0.24],
//     [1046.5, 0.4, "sine", 0.1, 0.36]
//   ]);

// // ==================== 6. THEME MANAGEMENT ====================

// function applyTheme(theme) {
//   document.documentElement.setAttribute('data-theme', theme);
//   iconMoon.style.display = theme === 'dark' ? 'block' : 'none';
//   iconSun.style.display  = theme === 'dark' ? 'none'  : 'block';
//   localStorage.setItem(THEME_KEY, theme);
// }

// themeToggle.addEventListener('click', () => {
//   const current = document.documentElement.getAttribute('data-theme');
//   const next = current === 'dark' ? 'light' : 'dark';
//   applyTheme(next);
//   playClick();
// });

// // ==================== SOUND TOGGLE ====================

// function applySoundIcon() {
//   iconSoundOn.style.display  = soundEnabled ? 'block' : 'none';
//   iconSoundOff.style.display = soundEnabled ? 'none'  : 'block';
// }

// soundToggle.addEventListener('click', () => {
//   soundEnabled = !soundEnabled;
//   localStorage.setItem(SOUND_KEY, String(soundEnabled));
//   applySoundIcon();
//   if (soundEnabled) playClick();
// });

// // ==================== 7. STORAGE (LEADERBOARD) ====================

// function loadLeaderboard() {
//   try {
//     const raw = localStorage.getItem(LEADERBOARD_KEY);
//     return raw ? JSON.parse(raw) : [];
//   } catch (e) {
//     return [];
//   }
// }

// function saveLeaderboardEntry(entry) {
//   const board = loadLeaderboard();
//   board.push(entry);
//   board.sort((a, b) => b.percentage - a.percentage || b.score - a.score);
//   try {
//     localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(board.slice(0, 50)));
//   } catch (e) {
//     console.warn('Failed to save leaderboard entry:', e);
//   }
// }

// function getPersonalBest(category, difficulty) {
//   const board = loadLeaderboard();
//   const filtered = board.filter(e => e.category === category && e.difficulty === difficulty);
//   if (filtered.length === 0) return null;
//   return filtered.reduce((max, e) => e.percentage > max.percentage ? e : max);
// }

// function getTopEntries(filter = 'all', limit = 10) {
//   const board = loadLeaderboard();
//   const filtered = filter === 'all' ? board : board.filter(e => e.category === filter);
//   filtered.sort((a, b) => b.percentage - a.percentage || b.score - a.score);
//   return filtered.slice(0, limit);
// }

// // ==================== 8. SCREEN MANAGEMENT ====================

// function showScreen(name) {
//   previousScreen = currentScreen;
//   currentScreen = name;
//   [startScreen, quizScreen, resultsScreen, reviewScreen, leaderboardScreen].forEach(s => s.classList.remove('active'));
//   const target = { start: startScreen, quiz: quizScreen, results: resultsScreen, review: reviewScreen, leaderboard: leaderboardScreen }[name];
//   if (target) target.classList.add('active');
//   window.scrollTo({ top: 0, behavior: 'smooth' });
// }

// // ==================== 9. START SCREEN ====================

// function updatePersonalBest() {
//   if (currentCategory && currentDifficulty) {
//     const best = getPersonalBest(currentCategory, currentDifficulty);
//     pbValue.textContent = best ? `${best.score}/${best.total} (${best.percentage}%)` : 'No attempts yet';
//     personalBest.style.display = 'flex';
//   } else {
//     personalBest.style.display = 'none';
//   }
// }

// function checkStartReady() {
//   startBtn.disabled = !(currentCategory && currentDifficulty);
//   updatePersonalBest();
// }

// function initStartScreen() {
//   catCards.forEach(card => {
//     card.addEventListener('click', () => {
//       catCards.forEach(c => c.classList.remove('selected'));
//       card.classList.add('selected');
//       currentCategory = card.dataset.category;
//       playClick();
//       checkStartReady();
//     });
//   });

//   diffCards.forEach(card => {
//     card.addEventListener('click', () => {
//       diffCards.forEach(c => c.classList.remove('selected'));
//       card.classList.add('selected');
//       currentDifficulty = card.dataset.difficulty;
//       playClick();
//       checkStartReady();
//     });
//   });
// }

// startBtn.addEventListener('click', () => {
//   if (!currentCategory || !currentDifficulty) return;
//   startQuiz();
// });

// viewLeaderboardStart.addEventListener('click', () => {
//   showScreen('leaderboard');
//   renderLeaderboard();
// });

// // ==================== 10. QUIZ FLOW ====================

// /**
//  * Start a new quiz:
//  *   - Filter questions by selected category AND difficulty
//  *   - Group available questions by topic
//  *   - For each topic, pick ONE random question
//  *   - Shuffle the selected questions
//  *   - Slice to ensure exactly 7 questions
//  *   - Shuffle options within each question
//  */
// function startQuiz() {
//   const filtered = quizQuestions.filter(q => q.category === currentCategory && q.difficulty === currentDifficulty);
  
//   // Group questions by topic
//   const topics = {};
//   filtered.forEach(q => {
//     if (!topics[q.topic]) topics[q.topic] = [];
//     topics[q.topic].push(q);
//   });
  
//   // Pick one random question per topic
//   let selectedQuestions = [];
//   Object.keys(topics).forEach(topic => {
//     const questionsInTopic = topics[topic];
//     const randomIndex = Math.floor(Math.random() * questionsInTopic.length);
//     selectedQuestions.push(questionsInTopic[randomIndex]);
//   });
  
//   // Shuffle the selected questions
//   selectedQuestions = shuffle(selectedQuestions);
  
//   // Ensure exactly 7 questions in the quiz
//   if (selectedQuestions.length > 7) {
//     selectedQuestions = selectedQuestions.slice(0, 7);
//   }
  
//   // Shuffle options within each selected question
//   currentQuestions = selectedQuestions.map(shuffleOptions);
  
//   currentQuestionIndex = 0;
//   score = 0;
//   userAnswers = [];
//   scoreValue.textContent = '0';
//   totalNum.textContent = currentQuestions.length;

//   showScreen('quiz');
//   loadQuestion();
// }

// function loadQuestion() {
//   const q = currentQuestions[currentQuestionIndex];
//   canAnswer = false;
//   clearInterval(timerInterval);

//   currentNum.textContent = currentQuestionIndex + 1;
//   const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
//   progressFill.style.width = `${progress}%`;

//   nextBtnLabel.textContent = currentQuestionIndex === currentQuestions.length - 1 ? 'See Results' : 'Next';
//   nextBtn.disabled = true;

//   questionCard.classList.add('fading');

//   setTimeout(() => {
//     topicTag.textContent = q.topic;
//     questionText.innerHTML = formatCode(q.question);

//     optionsGrid.innerHTML = '';
//     const letters = ['A', 'B', 'C', 'D'];
//     q.options.forEach((opt, i) => {
//       const btn = document.createElement('button');
//       btn.className = 'option';
//       btn.type = 'button';
//       btn.dataset.index = i;
//       btn.innerHTML = `
//         <span class="option-letter">${letters[i]}</span>
//         <span class="option-text">${formatCode(opt)}</span>
//         <span class="option-icon"></span>
//       `;
//       btn.addEventListener('click', () => selectOption(i));
//       optionsGrid.appendChild(btn);
//     });

//     explanation.classList.remove('show');
//     explanation.innerHTML = '';

//     questionCard.classList.remove('fading');

//     startTimer();
//     canAnswer = true;
//   }, 250);
// }

// function selectOption(index) {
//   if (!canAnswer) return;
//   canAnswer = false;
//   clearInterval(timerInterval);

//   const q = currentQuestions[currentQuestionIndex];
//   const buttons = optionsGrid.children;
//   const isCorrect = index === q.correct;

//   userAnswers.push({
//     topic: q.topic,
//     question: q.question,
//     options: q.options,
//     correctIndex: q.correct,
//     selectedIndex: index,
//     isCorrect: isCorrect,
//     timedOut: false,
//     explanation: q.explanation
//   });

//   if (isCorrect) {
//     buttons[index].classList.add('correct');
//     buttons[index].querySelector('.option-icon').innerHTML = checkIcon();
//     score++;
//     updateScore();
//     playCorrect();
//   } else {
//     buttons[index].classList.add('incorrect');
//     buttons[index].querySelector('.option-icon').innerHTML = xIcon();
//     buttons[q.correct].classList.add('correct');
//     buttons[q.correct].querySelector('.option-icon').innerHTML = checkIcon();
//     playIncorrect();
//   }

//   Array.from(buttons).forEach(b => b.classList.add('locked'));

//   explanation.innerHTML = formatCode(q.explanation);
//   explanation.classList.add('show');

//   setTimeout(() => { nextBtn.disabled = false; }, 500);
// }

// function handleTimeout() {
//   if (!canAnswer) return;
//   canAnswer = false;
//   const q = currentQuestions[currentQuestionIndex];
//   const buttons = optionsGrid.children;

//   userAnswers.push({
//     topic: q.topic,
//     question: q.question,
//     options: q.options,
//     correctIndex: q.correct,
//     selectedIndex: -1,
//     isCorrect: false,
//     timedOut: true,
//     explanation: q.explanation
//   });

//   buttons[q.correct].classList.add('correct');
//   buttons[q.correct].querySelector('.option-icon').innerHTML = checkIcon();

//   Array.from(buttons).forEach(b => b.classList.add('locked'));

//   explanation.innerHTML = "<strong style=\"color: var(--red);\">Time's up!</strong> " + formatCode(q.explanation);
//   explanation.classList.add('show');

//   playIncorrect();

//   setTimeout(() => { nextBtn.disabled = false; }, 500);
// }

// nextBtn.addEventListener('click', () => {
//   playClick();
//   currentQuestionIndex++;
//   if (currentQuestionIndex >= currentQuestions.length) {
//     showResults();
//   } else {
//     loadQuestion();
//   }
// });

// // ==================== 11. TIMER ====================

// function startTimer() {
//   clearInterval(timerInterval);
//   const totalTime = DIFFICULTIES[currentDifficulty].time;
//   timeLeft = totalTime;
//   updateTimerDisplay();

//   timerInterval = setInterval(() => {
//     timeLeft--;
//     updateTimerDisplay();
//     if (timeLeft <= 0) {
//       clearInterval(timerInterval);
//       handleTimeout();
//     }
//   }, 1000); // Every 1 sec
// }

// function updateTimerDisplay() {
//   const totalTime = DIFFICULTIES[currentDifficulty].time;
//   const circumference = 2 * Math.PI * 28; //Circle radius =28px

//   const offset = circumference * (1 - timeLeft / totalTime);

//   timerRingFill.style.strokeDashoffset = offset;
//   timerText.textContent = timeLeft;

//   const ratio = timeLeft / totalTime;
//   if (ratio > 0.5) {
//     timerRingFill.style.stroke = 'var(--teal)';
//     timerText.style.color = 'var(--teal)';
//     timerText.classList.remove('low');
//   } else if (ratio > 0.25) {
//     timerRingFill.style.stroke = 'var(--amber)';
//     timerText.style.color = 'var(--amber)';
//     timerText.classList.remove('low');
//   } else {
//     timerRingFill.style.stroke = 'var(--red)';
//     timerText.style.color = 'var(--red)';
//     timerText.classList.add('low');
//   }
// }

// // ==================== 12. SCORE ====================

// function updateScore() {
//   scoreValue.textContent = score;
//   scoreValue.classList.remove('pulse');
//   void scoreValue.offsetWidth;
//   scoreValue.classList.add('pulse');
// }

// // ==================== 13. RESULTS ====================

// function showResults() {
//   const total = currentQuestions.length;
//   const percentage = Math.round((score / total) * 100);
//   const best = getPersonalBest(currentCategory, currentDifficulty);
//   const previousBest = best ? best.percentage : 0;
//   const isNewBest = percentage > previousBest;

//   let perfLabel, message;
//   if (percentage >= 90) {
//     perfLabel = 'Outstanding';
//     message = 'JavaScript mastery at work. Truly exceptional.';
//   } else if (percentage >= 80) {
//     perfLabel = 'Excellent';
//     message = 'You clearly know your stuff. Great job!';
//   } else if (percentage >= 70) {
//     perfLabel = 'Good';
//     message = 'Solid understanding shown. A little more practice and you are there.';
//   } else if (percentage >= 50) {
//     perfLabel = 'Fair';
//     message = 'Getting there — review the explanations and try again.';
//   } else {
//     perfLabel = 'Needs Improvement';
//     message = 'Keep practicing. Every expert started here.';
//   }

//   //Update display
//   resultTotal.textContent = total; 
//   resultPercentage.textContent = percentage + '%';
//   resultPerformance.textContent = perfLabel;
//   resultMessage.textContent = message;
//   statCategory.textContent = CATEGORIES[currentCategory].name;
//   statDifficulty.textContent = DIFFICULTIES[currentDifficulty].name;
//   statBest.textContent = previousBest > 0 ? previousBest + '%' : '—';

//   const playerName = (nameInput.value.trim() || 'Anonymous').slice(0, 16);
//   saveLeaderboardEntry({
//     name: playerName,
//     category: currentCategory,
//     difficulty: currentDifficulty,
//     score: score,
//     total: total,
//     percentage: percentage,
//     date: new Date().toISOString()
//   });

//   newBestBanner.classList.toggle('show', isNewBest);

//   showScreen('results');
//   animateNumber(resultScore, 0, score, 1000);

//   playComplete();

//   if (percentage > 80) {
//     setTimeout(() => launchConfetti(), 400);
//   }
// }

// function animateNumber(el, from, to, duration) {
//   const start = performance.now();
//   function step(now) {
//     const elapsed = now - start;
//     const progress = Math.min(elapsed / duration, 1);
//     const eased = 1 - Math.pow(1 - progress, 3);
//     el.textContent = Math.round(from + (to - from) * eased);
//     if (progress < 1) requestAnimationFrame(step);
//   }
//   requestAnimationFrame(step);
// }

// // ==================== 14. REVIEW SCREEN ====================

// function renderReview() {
//   const total = userAnswers.length;
//   const correct = userAnswers.filter(a => a.isCorrect).length;
//   const percentage = Math.round((correct / total) * 100);

//   reviewSummary.innerHTML = `You answered <strong>${correct}</strong> out of <strong>${total}</strong> correctly (<strong>${percentage}%</strong>).`;

//   const letters = ['A', 'B', 'C', 'D'];
//   reviewList.innerHTML = '';

//   userAnswers.forEach((ans, i) => {
//     const item = document.createElement('div');
//     item.className = 'review-item';
//     item.style.animationDelay = `${i * 0.05}s`;

//     let statusClass, statusIcon, statusLabel;
//     if (ans.timedOut) {
//       statusClass = 'review-status-timeout';
//       statusIcon = clockIcon();
//       statusLabel = "Time's Up";
//     } else if (ans.isCorrect) {
//       statusClass = 'review-status-correct';
//       statusIcon = checkIcon();
//       statusLabel = 'Correct';
//     } else {
//       statusClass = 'review-status-incorrect';
//       statusIcon = xIcon();
//       statusLabel = 'Incorrect';
//     }

//     let optionsHTML = '';
//     ans.options.forEach((opt, idx) => {
//       const isCorrectOpt = idx === ans.correctIndex;
//       const isSelectedOpt = idx === ans.selectedIndex;
//       let classes = 'review-option';
//       if (isCorrectOpt) classes += ' ro-correct';
//       if (isSelectedOpt && !isCorrectOpt) classes += ' ro-incorrect';
//       if (isSelectedOpt) classes += ' ro-selected';

//       let badge = '';
//       if (isCorrectOpt && isSelectedOpt) {
//         badge = '<span class="ro-badge">Your answer · Correct</span>';
//       } else if (isCorrectOpt) {
//         badge = '<span class="ro-badge">Correct answer</span>';
//       } else if (isSelectedOpt) {
//         badge = '<span class="ro-badge">Your answer</span>';
//       }

//       optionsHTML += `
//         <div class="${classes}">
//           <span class="ro-letter">${letters[idx]}</span>
//           <span class="ro-text">${formatCode(opt)}</span>
//           ${badge}
//         </div>
//       `;
//     });

//     const timeoutNote = ans.timedOut ? '<div class="review-timeout-note">You did not answer in time.</div>' : '';

//     item.innerHTML = `
//       <div class="review-item-header">
//         <div class="review-status ${statusClass}">
//           ${statusIcon}
//           ${statusLabel}
//         </div>
//         <div class="review-topic">${ans.topic}</div>
//         <div class="review-q-num">Question ${i + 1} of ${total}</div>
//       </div>
//       <div class="review-question">${formatCode(ans.question)}</div>
//       ${timeoutNote}
//       <div class="review-options">${optionsHTML}</div>
//       <div class="review-explanation">${formatCode(ans.explanation)}</div>
//     `;

//     reviewList.appendChild(item);
//   });
// }

// reviewAnswersBtn.addEventListener('click', () => {
//   playClick();
//   renderReview();
//   showScreen('review');
// });

// backToResultsBtn.addEventListener('click', () => {
//   playClick();
//   showScreen('results');
// });

// // ==================== 15. LEADERBOARD SCREEN ====================

// function renderLeaderboard() {
//   const entries = getTopEntries(currentFilter, 10);

//   if (entries.length === 0) {
//     leaderboardList.innerHTML = '<div class="lb-empty">No scores yet. Be the first to make the leaderboard!</div>';
//     return;
//   }

//   leaderboardList.innerHTML = '';

//   entries.forEach((entry, i) => {
//     const row = document.createElement('div');
//     row.className = `lb-entry rank-${i + 1}`;
//     row.style.animationDelay = `${i * 0.04}s`;

//     const catClass = `lb-cat-${entry.category}`;

//     row.innerHTML = `
//       <div class="lb-rank">${i + 1}</div>
//       <div class="lb-info">
//         <div class="lb-name">${escapeHtml(entry.name)}</div>
//         <div class="lb-meta">
//           <span class="lb-cat ${catClass}">${CATEGORIES[entry.category].name}</span>
//           <span>·</span>
//           <span>${DIFFICULTIES[entry.difficulty].name}</span>
//         </div>
//       </div>
//       <div class="lb-score">
//         <div class="lb-score-value">${entry.score}/${entry.total}</div>
//         <div class="lb-score-pct">${entry.percentage}%</div>
//       </div>
//       <div class="lb-date">${formatDate(entry.date)}</div>
//     `;

//     leaderboardList.appendChild(row);
//   });
// }

// function escapeHtml(text) {
//   const div = document.createElement('div');
//   div.textContent = text;
//   return div.innerHTML;
// }

// filterBtns.forEach(btn => {
//   btn.addEventListener('click', () => {
//     playClick();
//     filterBtns.forEach(b => b.classList.remove('active'));
//     btn.classList.add('active');
//     currentFilter = btn.dataset.filter;
//     renderLeaderboard();
//   });
// });

// leaderboardBackBtn.addEventListener('click', () => {
//   playClick();
//   showScreen(previousScreen === 'leaderboard' ? 'start' : previousScreen);
// });

// // ==================== 16. CONFETTI ANIMATION ====================

// function launchConfetti() {
//   const canvas = $('confettiCanvas');
//   const ctx = canvas.getContext('2d');
//   canvas.width = window.innerWidth;
//   canvas.height = window.innerHeight;
//   canvas.classList.add('active');

//   const colors = ['#ff6b35', '#00d9a6', '#fbbf24', '#f72585', '#10b981', '#ffffff', '#ff8855', '#84cc16'];
//   const particles = [];

//   const centerX = canvas.width / 2;
//   const centerY = canvas.height * 0.35;
//   for (let i = 0; i < 120; i++) {
//     const angle = (Math.PI * 2 * i) / 120 + (Math.random() - 0.5) * 0.5;
//     const speed = Math.random() * 12 + 5;
//     particles.push({
//       x: centerX, y: centerY,
//       vx: Math.cos(angle) * speed,
//       vy: Math.sin(angle) * speed - 3,
//       gravity: 0.25,
//       size: Math.random() * 10 + 5,
//       color: colors[Math.floor(Math.random() * colors.length)],
//       rotation: Math.random() * 360,
//       rotationSpeed: (Math.random() - 0.5) * 15,
//       shape: Math.random() > 0.5 ? 'rect' : 'circle',
//       life: 1,
//       decay: 0.004 + Math.random() * 0.003
//     });
//   }

//   for (let i = 0; i < 80; i++) {
//     particles.push({
//       x: Math.random() * canvas.width,
//       y: -30 - Math.random() * 200,
//       vx: (Math.random() - 0.5) * 4,
//       vy: Math.random() * 3 + 2,
//       gravity: 0.15,
//       size: Math.random() * 8 + 4,
//       color: colors[Math.floor(Math.random() * colors.length)],
//       rotation: Math.random() * 360,
//       rotationSpeed: (Math.random() - 0.5) * 12,
//       shape: Math.random() > 0.5 ? 'rect' : 'circle',
//       life: 1,
//       decay: 0.003 + Math.random() * 0.002
//     });
//   }

//   function animate() {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//     let alive = false;

//     particles.forEach(p => {
//       p.x += p.vx;
//       p.y += p.vy;
//       p.vy += p.gravity;
//       p.vx *= 0.99;
//       p.rotation += p.rotationSpeed;
//       p.life -= p.decay;

//       if (p.life > 0 && p.y < canvas.height + 50) {
//         alive = true;
//         ctx.save();
//         ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
//         ctx.translate(p.x, p.y);
//         ctx.rotate(p.rotation * Math.PI / 180);
//         ctx.fillStyle = p.color;

//         if (p.shape === 'rect') {
//           ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
//         } else {
//           ctx.beginPath();
//           ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
//           ctx.fill();
//         }

//         ctx.restore();
//       }
//     });

//     if (alive) {
//       requestAnimationFrame(animate);
//     } else {
//       canvas.classList.remove('active');
//       ctx.clearRect(0, 0, canvas.width, canvas.height);
//     }
//   }

//   animate();
// }

// // ==================== 17. RESTART / CHANGE ====================

// restartBtn.addEventListener('click', () => {
//   playClick();
//   startQuiz();
// });

// changeDifficultyBtn.addEventListener('click', () => {
//   playClick();
//   showScreen('start');
//   updatePersonalBest();
// });

// viewLeaderboardResults.addEventListener('click', () => {
//   playClick();
//   showScreen('leaderboard');
//   renderLeaderboard();
// });

// // ==================== 18. KEYBOARD SUPPORT ====================

// document.addEventListener('keydown', (e) => {
//   if (currentScreen === 'quiz' && ['1', '2', '3', '4'].includes(e.key) && canAnswer) {
//     const idx = parseInt(e.key, 10) - 1;
//     if (idx < currentQuestions[currentQuestionIndex].options.length) {
//       selectOption(idx);
//     }
//   }
//   else if (currentScreen === 'quiz' && e.key === 'Enter' && !nextBtn.disabled) {
//     e.preventDefault();
//     nextBtn.click();
//   }
// });

// // ==================== 19. ICONS ====================

// function checkIcon() {
//   return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
// }

// function xIcon() {
//   return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
// }

// function clockIcon() {
//   return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
// }

// // ==================== 20. INITIALIZATION ====================
// // Load saved theme
// const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
// applyTheme(savedTheme);

// applySoundIcon();

// initStartScreen();

// document.addEventListener('click', function initOnFirstClick() {
//   initAudio();
//   document.removeEventListener('click', initOnFirstClick);
// }, { once: true });

// window.addEventListener('resize', () => {
//   const canvas = $('confettiCanvas');
//   if (canvas.classList.contains('active')) {
//     canvas.width = window.innerWidth;
//     canvas.height = window.innerHeight;
//   }
// });

// // ==================== PWA SERVICE WORKER ====================

// /**
//  * Registers the service worker to enable offline capabilities (PWA).
//  * We check if 'serviceWorker' exists in the navigator to ensure 
//  * the browser supports it.
//  */
// const registerServiceWorker = () => {
//   if ('serviceWorker' in navigator) {
//     window.addEventListener('load', () => {
//       navigator.serviceWorker
//         .register('./sw.js') 
//         .then((registration) => {
//           console.log('✅ ServiceWorker registration successful with scope: ', registration.scope);
//         })
//         .catch((error) => {
//           console.error('❌ ServiceWorker registration failed:', error);
//         });
//     });
//   } else {
//     console.warn('🚫 Browser does not support Service Workers.');
//   }
// };

// // Initialize PWA features
// registerServiceWorker();