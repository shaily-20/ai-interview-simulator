const CATEGORIES = ['frontend', 'backend', 'fullstack', 'ds', 'system-design'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];

function isValidCategory(value) {
  return CATEGORIES.includes(value);
}

function isValidDifficulty(value) {
  return DIFFICULTIES.includes(value);
}

module.exports = { CATEGORIES, DIFFICULTIES, isValidCategory, isValidDifficulty };
