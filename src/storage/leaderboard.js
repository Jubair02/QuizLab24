import { LEADERBOARD_KEY } from '../config/constants.js';

export function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveLeaderboardEntry(entry) {
  const board = loadLeaderboard();
  board.push(entry);
  board.sort((a, b) => b.percentage - a.percentage || b.score - a.score);
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(board.slice(0, 50)));
  } catch (e) {
    console.warn('Failed to save leaderboard entry:', e);
  }
}

export function getPersonalBest(category, difficulty) {
  const board = loadLeaderboard();
  const filtered = board.filter(e => e.category === category && e.difficulty === difficulty);
  if (filtered.length === 0) return null;
  return filtered.reduce((max, e) => e.percentage > max.percentage ? e : max);
}

export function getTopEntries(filter = 'all', limit = 10) {
  const board = loadLeaderboard();
  const filtered = filter === 'all' ? board : board.filter(e => e.category === filter);
  filtered.sort((a, b) => b.percentage - a.percentage || b.score - a.score);
  return filtered.slice(0, limit);
}