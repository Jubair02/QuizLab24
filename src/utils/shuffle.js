// Fisher-Yates array shuffle algorithm
export function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Shuffles the options of a question while preserving the index of the correct answer
export function shuffleOptions(question) {
  const indexed = question.options.map((opt, i) => ({ opt, isCorrect: i === question.correct }));
  const shuffled = shuffle(indexed);
  return {
    ...question,
    options: shuffled.map(o => o.opt),
    correct: shuffled.findIndex(o => o.isCorrect)
  };
}