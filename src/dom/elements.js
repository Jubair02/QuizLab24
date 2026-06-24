// Utility for querying elements safely
export const $ = (id) => document.getElementById(id);

// Centralized DOM exports so we don't query the DOM repeatedly
export const DOM = {
  // Screens
  startScreen: $('startScreen'),
  quizScreen: $('quizScreen'),
  resultsScreen: $('resultsScreen'),
  reviewScreen: $('reviewScreen'),
  leaderboardScreen: $('leaderboardScreen'),

  // Start Screen Elements
  nameInput: $('nameInput'),
  catCards: document.querySelectorAll('.cat-card'),
  diffCards: document.querySelectorAll('.diff-card'),
  startBtn: $('startBtn'),
  personalBest: $('personalBest'),
  pbValue: $('pbValue'),
  viewLeaderboardStart: $('viewLeaderboardStart'),

  // Quiz Elements
  topicTag: $('topicTag'),
  currentNum: $('currentNum'),
  totalNum: $('totalNum'),
  timerText: $('timerText'),
  timerRingFill: document.querySelector('.timer-ring-fill'),
  progressFill: $('progressFill'),
  questionCard: $('questionCard'),
  questionText: $('questionText'),
  optionsGrid: $('optionsGrid'),
  explanation: $('explanation'),
  scoreValue: $('scoreValue'),
  nextBtn: $('nextBtn'),
  nextBtnLabel: $('nextBtnLabel'),

  // Results & Review
  resultPercentage: $('resultPercentage'),
  resultPerformance: $('resultPerformance'),
  resultScore: $('resultScore'),
  resultTotal: $('resultTotal'),
  resultMessage: $('resultMessage'),
  newBestBanner: $('newBestBanner'),
  statCategory: $('statCategory'),
  statDifficulty: $('statDifficulty'),
  statBest: $('statBest'),
  reviewAnswersBtn: $('reviewAnswersBtn'),
  viewLeaderboardResults: $('viewLeaderboardResults'),
  changeDifficultyBtn: $('changeDifficultyBtn'),
  restartBtn: $('restartBtn'),
  reviewList: $('reviewList'),
  reviewSummary: $('reviewSummary'),
  backToResultsBtn: $('backToResultsBtn'),

  // Leaderboard
  leaderboardList: $('leaderboardList'),
  leaderboardBackBtn: $('leaderboardBackBtn'),
  filterBtns: document.querySelectorAll('.filter-btn'),

  // Toggles
  themeToggle: $('themeToggle'),
  soundToggle: $('soundToggle'),
  iconSoundOn: document.querySelector('.icon-sound-on'),
  iconSoundOff: document.querySelector('.icon-sound-off'),
  iconMoon: document.querySelector('.icon-moon'),
  iconSun: document.querySelector('.icon-sun')
};