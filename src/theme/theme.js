import { DOM } from '../dom/elements.js';
import { THEME_KEY, SOUND_KEY } from '../config/constants.js';
import { state } from '../config/state.js';
import { playClick } from '../audio/audio.js';

export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  DOM.iconMoon.style.display = theme === 'dark' ? 'block' : 'none';
  DOM.iconSun.style.display  = theme === 'dark' ? 'none'  : 'block';
  localStorage.setItem(THEME_KEY, theme);
}

export function applySoundIcon() {
  DOM.iconSoundOn.style.display  = state.soundEnabled ? 'block' : 'none';
  DOM.iconSoundOff.style.display = state.soundEnabled ? 'none'  : 'block';
}

export function initThemeAndSound() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);
  applySoundIcon();

  DOM.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    playClick();
  });

  DOM.soundToggle.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    localStorage.setItem(SOUND_KEY, String(state.soundEnabled));
    applySoundIcon();
    if (state.soundEnabled) playClick();
  });
}