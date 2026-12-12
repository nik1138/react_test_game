// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'react-test-game-theme',
  language: 'react-test-game-language',
  questionMode: 'react-test-game-question-mode',
  questionTopics: 'react-test-game-question-topics',
  gameMode: 'react-test-game-game-mode',
  timer: 'react-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
