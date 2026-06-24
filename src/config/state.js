// Centralized state object. 
// Using an object allows all modules to read and mutate the same data.
export const state = {
  currentCategory: null,
  currentDifficulty: null,
  currentQuestions: [],
  currentQuestionIndex: 0,
  score: 0,
  canAnswer: false,
  timerInterval: null,
  timeLeft: 0,
  currentScreen: 'start',
  previousScreen: 'start',
  userAnswers: [],
  soundEnabled: localStorage.getItem('jsQuizLabSound') !== "false"
};