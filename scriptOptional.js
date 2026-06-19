/**
 * script.js — JS Quiz Lab Application Logic
 * 
 * A modular, maintainable structure using modern ES6+ syntax.
 * Sections:
 *   1. Config & State
 *   2. DOM References
 *   3. Utilities
 *   4. Audio Engine
 *   5. Theme & Sound Management
 *   6. Storage (Leaderboard)
 *   7. Screen Management
 *   8. Quiz Flow Logic
 *   9. Timer & Score
 *  10. Results & Review Logic
 *  11. Leaderboard Logic
 *  12. Confetti Animation
 *  13. Event Listeners & Initialization
 */

// ==================== 1. CONFIG & STATE ====================
const DIFFICULTIES = {
  easy:   { name: 'Easy',   time: 20 },
  medium: { name: 'Medium', time: 25 },
  hard:   { name: 'Hard',   time: 30 }
};

const CATEGORIES = {
  javascript: { name: 'JavaScript', short: 'JS' },
  react:      { name: 'React',      short: 'Re' },
  node:       { name: 'Node.js',    short: 'Nd' }
};

const STORAGE_KEYS = {
  leaderboard: 'jsQuizLabLeaderboard',
  theme: 'jsQuizLabTheme',
  sound: 'jsQuizLabSound'
};

// Application state variables
let currentCategory = null;
let currentDifficulty = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let canAnswer = false;
let timerInterval = null;
let timeLeft = 0;
let currentScreen = 'start';
let previousScreen = 'start';
let userAnswers = [];
let currentFilter = 'all';

// Audio state
let audioCtx = null;
let soundEnabled = localStorage.getItem(STORAGE_KEYS.sound) !== 'false';

// ==================== 2. DOM REFERENCES ====================
const $ = (id) => document.getElementById(id);

const screens = {
  start: $('startScreen'),
  quiz: $('quizScreen'),
  results: $('resultsScreen'),
  review: $('reviewScreen'),
  leaderboard: $('leaderboardScreen')
};

// Start Screen
const nameInput = $('nameInput');
const catCards = document.querySelectorAll('.cat-card');
const diffCards = document.querySelectorAll('.diff-card');
const startBtn = $('startBtn');
const personalBest = $('personalBest');
const pbValue = $('pbValue');
const viewLeaderboardStart = $('viewLeaderboardStart');

// Quiz Screen
const topicTag = $('topicTag');
const currentNum = $('currentNum');
const totalNum = $('totalNum');
const timerText = $('timerText');
const timerRingFill = document.querySelector('.timer-ring-fill');
const progressFill = $('progressFill');
const questionCard = $('questionCard');
const questionText = $('questionText');
const optionsGrid = $('optionsGrid');
const explanation = $('explanation');
const scoreValue = $('scoreValue');
const nextBtn = $('nextBtn');
const nextBtnLabel = $('nextBtnLabel');

// Results Screen
const resultPercentage = $('resultPercentage');
const resultPerformance = $('resultPerformance');
const resultScore = $('resultScore');
const resultTotal = $('resultTotal');
const resultMessage = $('resultMessage');
const newBestBanner = $('newBestBanner');
const statCategory = $('statCategory');
const statDifficulty = $('statDifficulty');
const statBest = $('statBest');

// Review Screen
const reviewList = $('reviewList');
const reviewSummary = $('reviewSummary');

// Leaderboard Screen
const leaderboardList = $('leaderboardList');
const filterBtns = document.querySelectorAll('.filter-btn');

// Top Controls
const themeToggle = $('themeToggle');
const soundToggle = $('soundToggle');

// ==================== 3. UTILITIES ====================

/** Fisher-Yates shuffle. Returns a new array, does not mutate the original. */
const shuffle = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

/** Shuffles a question's options and updates the correct index. */
const shuffleOptions = (question) => {
  const indexedOptions = question.options.map((opt, i) => ({ 
    text: opt, 
    isCorrect: i === question.correct 
  }));
  
  const shuffled = shuffle(indexedOptions);
  
  return {
    ...question,
    options: shuffled.map(o => o.text),
    correct: shuffled.findIndex(o => o.isCorrect)
  };
};

/** Escapes HTML, converts `code` to <code>, and \n to <br> for safe rendering. */
const formatCode = (text) => {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
    
  return escaped
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br>');
};

/** Formats an ISO date string into a short label like "Jan 5". */
const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });
};

/** Escapes HTML to prevent XSS from user-entered names in the leaderboard. */
const escapeHtml = (text) => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};

// ==================== 4. AUDIO ENGINE ====================

/** Lazily create/resume AudioContext (required after user gesture). */
const initAudio = () => {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('Web Audio API not supported.');
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
};

/** Plays a single tone with given frequency, duration, waveform, and volume. */
const playTone = (freq, duration, type = 'sine', volume = 0.1, delay = 0) => {
  if (!soundEnabled || !audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = type;
  osc.frequency.value = freq;
  
  const startTime = audioCtx.currentTime + delay;
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start(startTime);
  osc.stop(startTime + duration);
};

const playCorrect = () => {
  initAudio();
  playTone(523.25, 0.1, 'sine', 0.12, 0);   // C5
  playTone(659.25, 0.1, 'sine', 0.12, 0.1); // E5
  playTone(783.99, 0.2, 'sine', 0.12, 0.2); // G5
};

const playIncorrect = () => {
  initAudio();
  playTone(196.00, 0.15, 'sawtooth', 0.08, 0);    // G3
  playTone(146.83, 0.3, 'sawtooth', 0.08, 0.15);  // D3
};

const playClick = () => {
  initAudio();
  playTone(800, 0.03, 'sine', 0.04, 0);
};

const playComplete = () => {
  initAudio();
  playTone(523.25, 0.12, 'sine', 0.1, 0);      // C5
  playTone(659.25, 0.12, 'sine', 0.1, 0.12);   // E5
  playTone(783.99, 0.12, 'sine', 0.1, 0.24);   // G5
  playTone(1046.50, 0.4, 'sine', 0.1, 0.36);   // C6
};

// ==================== 5. THEME & SOUND MANAGEMENT ====================

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelector('.icon-moon').style.display = theme === 'dark' ? 'block' : 'none';
  document.querySelector('.icon-sun').style.display  = theme === 'dark' ? 'none'  : 'block';
  localStorage.setItem(STORAGE_KEYS.theme, theme);
};

const applySoundIcon = () => {
  document.querySelector('.icon-sound-on').style.display  = soundEnabled ? 'block' : 'none';
  document.querySelector('.icon-sound-off').style.display = soundEnabled ? 'none'  : 'block';
};

// ==================== 6. STORAGE (LEADERBOARD) ====================

const loadLeaderboard = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.leaderboard);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const saveLeaderboardEntry = (entry) => {
  const board = loadLeaderboard();
  board.push(entry);
  // Sort by percentage (desc), then by score (desc)
  board.sort((a, b) => b.percentage - a.percentage || b.score - a.score);
  try {
    localStorage.setItem(STORAGE_KEYS.leaderboard, JSON.stringify(board.slice(0, 50)));
  } catch (e) {
    console.warn('Failed to save leaderboard entry:', e);
  }
};

const getPersonalBest = (category, difficulty) => {
  const board = loadLeaderboard();
  const filtered = board.filter(e => e.category === category && e.difficulty === difficulty);
  if (filtered.length === 0) return null;
  return filtered.reduce((max, e) => e.percentage > max.percentage ? e : max);
};

const getTopEntries = (filter = 'all', limit = 10) => {
  const board = loadLeaderboard();
  const filtered = filter === 'all' ? board : board.filter(e => e.category === filter);
  filtered.sort((a, b) => b.percentage - a.percentage || b.score - a.score);
  return filtered.slice(0, limit);
};

// ==================== 7. SCREEN MANAGEMENT ====================

const showScreen = (name) => {
  previousScreen = currentScreen;
  currentScreen = name;
  
  Object.values(screens).forEach(s => s.classList.remove('active'));
  if (screens[name]) screens[name].classList.add('active');
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// ==================== 8. QUIZ FLOW LOGIC ====================

const updatePersonalBest = () => {
  if (currentCategory && currentDifficulty) {
    const best = getPersonalBest(currentCategory, currentDifficulty);
    pbValue.textContent = best ? `${best.score}/${best.total} (${best.percentage}%)` : 'No attempts yet';
    personalBest.style.display = 'flex';
  } else {
    personalBest.style.display = 'none';
  }
};

const checkStartReady = () => {
  startBtn.disabled = !(currentCategory && currentDifficulty);
  updatePersonalBest();
};

/**
 * Starts a new quiz:
 * 1. Filters questions by category and difficulty.
 * 2. Groups them by topic.
 * 3. Picks exactly one random question per topic.
 * 4. Shuffles the selected questions and limits to exactly 7.
 * 5. Shuffles options within each question.
 */
const startQuiz = () => {
  const availableQuestions = quizQuestions.filter(
    q => q.category === currentCategory && q.difficulty === currentDifficulty
  );

  // Group questions by topic using reduce
  const questionsByTopic = availableQuestions.reduce((acc, q) => {
    if (!acc[q.topic]) acc[q.topic] = [];
    acc[q.topic].push(q);
    return acc;
  }, {});

  // Pick one random question from each topic
  const selectedQuestions = Object.values(questionsByTopic).map(topicQuestions => {
    const randomIndex = Math.floor(Math.random() * topicQuestions.length);
    return topicQuestions[randomIndex];
  });

  // Shuffle the selected questions and ensure exactly 7
  const finalQuestions = shuffle(selectedQuestions).slice(0, 7);

  // Shuffle options within each question for the final set
  currentQuestions = finalQuestions.map(shuffleOptions);

  // Reset state
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  scoreValue.textContent = '0';
  totalNum.textContent = currentQuestions.length;

  showScreen('quiz');
  loadQuestion();
};

const loadQuestion = () => {
  const q = currentQuestions[currentQuestionIndex];
  canAnswer = false; // Lock answering during transition
  clearInterval(timerInterval);

  // Update progress UI immediately
  currentNum.textContent = currentQuestionIndex + 1;
  const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
  progressFill.style.width = `${progress}%`;

  nextBtnLabel.textContent = currentQuestionIndex === currentQuestions.length - 1 ? 'See Results' : 'Next';
  nextBtn.disabled = true;

  // Fade out current question
  questionCard.classList.add('fading');

  // Wait for fade out animation before swapping content
  setTimeout(() => {
    topicTag.textContent = q.topic;
    questionText.innerHTML = formatCode(q.question);

    // Generate option buttons
    optionsGrid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option';
      btn.type = 'button';
      btn.innerHTML = `
        <span class="option-letter">${letters[i]}</span>
        <span class="option-text">${formatCode(opt)}</span>
        <span class="option-icon"></span>
      `;
      btn.addEventListener('click', () => selectOption(i));
      optionsGrid.appendChild(btn);
    });

    explanation.classList.remove('show');
    explanation.innerHTML = '';
    
    // Fade back in
    questionCard.classList.remove('fading');

    startTimer();
    canAnswer = true; // Unlock answering
  }, 250);
};

/**
 * Handles revealing the answer for both manual selection and timeouts.
 * @param {number} selectedIndex - The index of the chosen option, or -1 for timeout
 */
const revealAnswer = (selectedIndex) => {
  canAnswer = false;
  clearInterval(timerInterval);

  const q = currentQuestions[currentQuestionIndex];
  const buttons = Array.from(optionsGrid.children);
  const isCorrect = selectedIndex === q.correct;
  const isTimeout = selectedIndex === -1;

  // Record answer for the review screen
  userAnswers.push({
    topic: q.topic,
    question: q.question,
    options: q.options,
    correctIndex: q.correct,
    selectedIndex: selectedIndex,
    isCorrect: isCorrect,
    timedOut: isTimeout,
    explanation: q.explanation
  });

  // Always highlight the correct answer
  buttons[q.correct].classList.add('correct');
  buttons[q.correct].querySelector('.option-icon').innerHTML = checkIcon();

  // If wrong (and not a timeout), highlight the user's incorrect choice
  if (!isCorrect && !isTimeout) {
    buttons[selectedIndex].classList.add('incorrect');
    buttons[selectedIndex].querySelector('.option-icon').innerHTML = xIcon();
  }

  // Play sound and update score
  if (isCorrect) {
    score++;
    updateScore();
    playCorrect();
  } else {
    playIncorrect();
  }

  // Lock all buttons
  buttons.forEach(btn => btn.classList.add('locked'));

  // Reveal explanation
  const timeoutNote = isTimeout ? "<strong style=\"color: var(--red);\">Time's up!</strong> " : "";
  explanation.innerHTML = timeoutNote + formatCode(q.explanation);
  explanation.classList.add('show');

  // Enable Next button after a short visual delay
  setTimeout(() => { nextBtn.disabled = false; }, 500);
};

const selectOption = (index) => {
  if (!canAnswer) return;
  revealAnswer(index);
};

const handleTimeout = () => {
  if (!canAnswer) return;
  revealAnswer(-1); // -1 indicates no selection was made
};

// ==================== 9. TIMER & SCORE ====================

const startTimer = () => {
  clearInterval(timerInterval);
  const totalTime = DIFFICULTIES[currentDifficulty].time;
  timeLeft = totalTime;
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
};

const updateTimerDisplay = () => {
  const totalTime = DIFFICULTIES[currentDifficulty].time;
  const circumference = 2 * Math.PI * 28; // ≈ 175.93
  const offset = circumference * (1 - timeLeft / totalTime);

  timerRingFill.style.strokeDashoffset = offset;
  timerText.textContent = timeLeft;

  // Change color based on remaining time
  const ratio = timeLeft / totalTime;
  if (ratio > 0.5) {
    timerRingFill.style.stroke = 'var(--teal)';
    timerText.style.color = 'var(--teal)';
    timerText.classList.remove('low');
  } else if (ratio > 0.25) {
    timerRingFill.style.stroke = 'var(--amber)';
    timerText.style.color = 'var(--amber)';
    timerText.classList.remove('low');
  } else {
    timerRingFill.style.stroke = 'var(--red)';
    timerText.style.color = 'var(--red)';
    timerText.classList.add('low');
  }
};

const updateScore = () => {
  scoreValue.textContent = score;
  scoreValue.classList.remove('pulse');
  void scoreValue.offsetWidth; // Force reflow to restart CSS animation
  scoreValue.classList.add('pulse');
};

// ==================== 10. RESULTS & REVIEW LOGIC ====================

const showResults = () => {
  const total = currentQuestions.length;
  const percentage = Math.round((score / total) * 100);
  const best = getPersonalBest(currentCategory, currentDifficulty);
  const previousBest = best ? best.percentage : 0;
  const isNewBest = percentage > previousBest;

  // Determine performance label and message
  let perfLabel, message;
  if (percentage >= 90) {
    perfLabel = 'Outstanding';
    message = 'JavaScript mastery at work. Truly exceptional.';
  } else if (percentage >= 80) {
    perfLabel = 'Excellent';
    message = 'You clearly know your stuff. Great job!';
  } else if (percentage >= 70) {
    perfLabel = 'Good';
    message = 'Solid understanding shown. A little more practice and you are there.';
  } else if (percentage >= 50) {
    perfLabel = 'Fair';
    message = 'Getting there — review the explanations and try again.';
  } else {
    perfLabel = 'Needs Improvement';
    message = 'Keep practicing. Every expert started here.';
  }

  // Populate UI
  resultTotal.textContent = total;
  resultPercentage.textContent = `${percentage}%`;
  resultPerformance.textContent = perfLabel;
  resultMessage.textContent = message;
  statCategory.textContent = CATEGORIES[currentCategory].name;
  statDifficulty.textContent = DIFFICULTIES[currentDifficulty].name;
  statBest.textContent = previousBest > 0 ? `${previousBest}%` : '—';

  // Save to leaderboard
  const playerName = (nameInput.value.trim() || 'Anonymous').slice(0, 16);
  saveLeaderboardEntry({
    name: playerName,
    category: currentCategory,
    difficulty: currentDifficulty,
    score: score,
    total: total,
    percentage: percentage,
    date: new Date().toISOString()
  });

  newBestBanner.classList.toggle('show', isNewBest);

  showScreen('results');
  animateNumber(resultScore, 0, score, 1000);
  playComplete();

  // Celebrate if score > 80%
  if (percentage > 80) {
    setTimeout(launchConfetti, 400);
  }
};

/** Animates a number from `from` to `to` over `duration` ms using easeOutCubic. */
const animateNumber = (el, from, to, duration) => {
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (to - from) * eased);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const getReviewStatus = (ans) => {
  if (ans.timedOut) return { class: 'review-status-timeout', icon: clockIcon(), label: "Time's Up" };
  if (ans.isCorrect) return { class: 'review-status-correct', icon: checkIcon(), label: 'Correct' };
  return { class: 'review-status-incorrect', icon: xIcon(), label: 'Incorrect' };
};

const renderReview = () => {
  const total = userAnswers.length;
  const correct = userAnswers.filter(a => a.isCorrect).length;
  const percentage = Math.round((correct / total) * 100);

  reviewSummary.innerHTML = `You answered <strong>${correct}</strong> out of <strong>${total}</strong> correctly (<strong>${percentage}%</strong>).`;

  const letters = ['A', 'B', 'C', 'D'];

  // Map each answer record to an HTML string, then join them
  reviewList.innerHTML = userAnswers.map((ans, i) => {
    const status = getReviewStatus(ans);
    
    const optionsHTML = ans.options.map((opt, idx) => {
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

      return `
        <div class="${classes}">
          <span class="ro-letter">${letters[idx]}</span>
          <span class="ro-text">${formatCode(opt)}</span>
          ${badge}
        </div>
      `;
    }).join('');

    const timeoutNote = ans.timedOut ? '<div class="review-timeout-note">You did not answer in time.</div>' : '';

    return `
      <div class="review-item" style="animation-delay: ${i * 0.05}s">
        <div class="review-item-header">
          <div class="review-status ${status.class}">${status.icon} ${status.label}</div>
          <div class="review-topic">${ans.topic}</div>
          <div class="review-q-num">Question ${i + 1} of ${total}</div>
        </div>
        <div class="review-question">${formatCode(ans.question)}</div>
        ${timeoutNote}
        <div class="review-options">${optionsHTML}</div>
        <div class="review-explanation">${formatCode(ans.explanation)}</div>
      </div>
    `;
  }).join('');
};

// ==================== 11. LEADERBOARD LOGIC ====================

const renderLeaderboard = () => {
  const entries = getTopEntries(currentFilter, 10);

  if (entries.length === 0) {
    leaderboardList.innerHTML = '<div class="lb-empty">No scores yet. Be the first to make the leaderboard!</div>';
    return;
  }

  leaderboardList.innerHTML = entries.map((entry, i) => {
    const catClass = `lb-cat-${entry.category}`;
    return `
      <div class="lb-entry rank-${i + 1}" style="animation-delay: ${i * 0.04}s">
        <div class="lb-rank">${i + 1}</div>
        <div class="lb-info">
          <div class="lb-name">${escapeHtml(entry.name)}</div>
          <div class="lb-meta">
            <span class="lb-cat ${catClass}">${CATEGORIES[entry.category].name}</span>
            <span>·</span>
            <span>${DIFFICULTIES[entry.difficulty].name}</span>
          </div>
        </div>
        <div class="lb-score">
          <div class="lb-score-value">${entry.score}/${entry.total}</div>
          <div class="lb-score-pct">${entry.percentage}%</div>
        </div>
        <div class="lb-date">${formatDate(entry.date)}</div>
      </div>
    `;
  }).join('');
};

// ==================== 12. CONFETTI ANIMATION ====================

const launchConfetti = () => {
  const canvas = $('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.classList.add('active');

  const colors = ['#ff6b35', '#00d9a6', '#fbbf24', '#f72585', '#10b981', '#ffffff', '#ff8855', '#84cc16'];
  const particles = [];

  // Central burst
  const centerX = canvas.width / 2;
  const centerY = canvas.height * 0.35;
  for (let i = 0; i < 120; i++) {
    const angle = (Math.PI * 2 * i) / 120 + (Math.random() - 0.5) * 0.5;
    const speed = Math.random() * 12 + 5;
    particles.push({
      x: centerX, y: centerY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      gravity: 0.25, size: Math.random() * 10 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 15,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      life: 1, decay: 0.004 + Math.random() * 0.003
    });
  }

  // Rain from top
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -30 - Math.random() * 200,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 3 + 2,
      gravity: 0.15, size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 12,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      life: 1, decay: 0.003 + Math.random() * 0.002
    });
  }

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.rotationSpeed;
      p.life -= p.decay;

      if (p.life > 0 && p.y < canvas.height + 50) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    });

    if (alive) {
      requestAnimationFrame(animate);
    } else {
      canvas.classList.remove('active');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  animate();
};

// ==================== 13. ICONS ====================

const checkIcon = () => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const xIcon = () => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
const clockIcon = () => `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

// ==================== 14. EVENT LISTENERS & INITIALIZATION ====================

// Top Controls
themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
  playClick();
});

soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  localStorage.setItem(STORAGE_KEYS.sound, String(soundEnabled));
  applySoundIcon();
  if (soundEnabled) playClick();
});

// Start Screen Setup
catCards.forEach(card => {
  card.addEventListener('click', () => {
    catCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    currentCategory = card.dataset.category;
    playClick();
    checkStartReady();
  });
});

diffCards.forEach(card => {
  card.addEventListener('click', () => {
    diffCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    currentDifficulty = card.dataset.difficulty;
    playClick();
    checkStartReady();
  });
});

startBtn.addEventListener('click', () => {
  if (!currentCategory || !currentDifficulty) return;
  startQuiz();
});

viewLeaderboardStart.addEventListener('click', () => {
  showScreen('leaderboard');
  renderLeaderboard();
});

// Quiz Screen
nextBtn.addEventListener('click', () => {
  playClick();
  currentQuestionIndex++;
  if (currentQuestionIndex >= currentQuestions.length) {
    showResults();
  } else {
    loadQuestion();
  }
});

// Results & Review Screen
 $('reviewAnswersBtn').addEventListener('click', () => {
  playClick();
  renderReview();
  showScreen('review');
});

 $('backToResultsBtn').addEventListener('click', () => {
  playClick();
  showScreen('results');
});

 $('viewLeaderboardResults').addEventListener('click', () => {
  playClick();
  showScreen('leaderboard');
  renderLeaderboard();
});

 $('changeDifficultyBtn').addEventListener('click', () => {
  playClick();
  showScreen('start');
  updatePersonalBest();
});

 $('restartBtn').addEventListener('click', () => {
  playClick();
  startQuiz();
});

// Leaderboard Screen
 $('leaderboardBackBtn').addEventListener('click', () => {
  playClick();
  // Go back to wherever the user came from
  showScreen(previousScreen === 'leaderboard' ? 'start' : previousScreen);
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    playClick();
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderLeaderboard();
  });
});

// Global Keyboard Support
document.addEventListener('keydown', (e) => {
  if (currentScreen !== 'quiz') return;

  // 1-4 to select options
  if (['1', '2', '3', '4'].includes(e.key) && canAnswer) {
    const idx = parseInt(e.key, 10) - 1;
    if (idx < currentQuestions[currentQuestionIndex].options.length) {
      selectOption(idx);
    }
  }
  // Enter to advance
  else if (e.key === 'Enter' && !nextBtn.disabled) {
    e.preventDefault();
    nextBtn.click();
  }
});

// Initialize App
applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || 'dark');
applySoundIcon();

// Browsers require a user interaction before playing audio. 
// We initialize the AudioContext on the very first click anywhere.
document.addEventListener('click', function initOnFirstClick() {
  initAudio();
  document.removeEventListener('click', initOnFirstClick);
}, { once: true });

// Ensure the confetti canvas resizes correctly with the window
window.addEventListener('resize', () => {
  const canvas = $('confettiCanvas');
  if (canvas.classList.contains('active')) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});