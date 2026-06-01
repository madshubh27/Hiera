/**
 * frontendQuestionBank.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Curated frontend interview question bank for AI-powered mock interview platform.
 *
 * Covers: React · JavaScript · HTML/CSS · Browser/API · Frontend System Design · Behavioral
 * Styles: FAANG-inspired · Meta · Google · Startup · React Developer
 * Levels: Easy (18 Qs) · Medium (21 Qs) · Hard (17 Qs) → 56 total
 *
 * DISCLAIMER: These are industry-standard interview patterns and commonly asked
 * frontend interview questions. They are NOT official company interview questions.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { easyQuestions }   from './questions/easy.js';
import { mediumQuestions } from './questions/medium.js';
import { hardQuestions }   from './questions/hard.js';

/* ─────────────────────────────────────────────────────────────────────────── */
/*  MASTER BANK                                                                */
/* ─────────────────────────────────────────────────────────────────────────── */

/** All questions combined */
export const ALL_QUESTIONS = [
  ...easyQuestions,
  ...mediumQuestions,
  ...hardQuestions,
];

/* ─────────────────────────────────────────────────────────────────────────── */
/*  CONSTANTS                                                                  */
/* ─────────────────────────────────────────────────────────────────────────── */

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export const CATEGORIES = [
  'React',
  'JavaScript',
  'HTML/CSS',
  'Browser/API',
  'Frontend System Design',
  'Behavioral',
];

export const COMPANY_STYLES = ['FAANG', 'Meta', 'Startup', 'React Developer'];

/* ─────────────────────────────────────────────────────────────────────────── */
/*  CORE QUERY HELPERS                                                         */
/* ─────────────────────────────────────────────────────────────────────────── */

/**
 * Get all questions for a specific difficulty level.
 * @param {'Easy' | 'Medium' | 'Hard'} difficulty
 * @returns {Question[]}
 */
export function getQuestionsByDifficulty(difficulty) {
  if (!DIFFICULTIES.includes(difficulty)) {
    console.warn(`[QuestionBank] Unknown difficulty "${difficulty}". Valid: ${DIFFICULTIES.join(', ')}`);
    return [];
  }
  return ALL_QUESTIONS.filter(q => q.difficulty === difficulty);
}

/**
 * Get all questions for a specific category.
 * @param {string} category - e.g. 'React', 'JavaScript', 'HTML/CSS'
 * @returns {Question[]}
 */
export function getQuestionsByCategory(category) {
  return ALL_QUESTIONS.filter(q =>
    q.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Get questions matching both difficulty and category.
 * @param {'Easy'|'Medium'|'Hard'} difficulty
 * @param {string} category
 * @returns {Question[]}
 */
export function getQuestionsByDifficultyAndCategory(difficulty, category) {
  return ALL_QUESTIONS.filter(
    q => q.difficulty === difficulty &&
         q.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Get a single random question from the entire bank.
 * @returns {Question}
 */
export function getRandomQuestion() {
  return ALL_QUESTIONS[Math.floor(Math.random() * ALL_QUESTIONS.length)];
}

/**
 * Get a random question filtered by difficulty.
 * @param {'Easy'|'Medium'|'Hard'} difficulty
 * @returns {Question | null}
 */
export function getRandomQuestionByDifficulty(difficulty) {
  const pool = getQuestionsByDifficulty(difficulty);
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Get a random question filtered by category.
 * @param {string} category
 * @returns {Question | null}
 */
export function getRandomQuestionByCategory(category) {
  const pool = getQuestionsByCategory(category);
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Get a question by its unique ID.
 * @param {string} id
 * @returns {Question | undefined}
 */
export function getQuestionById(id) {
  return ALL_QUESTIONS.find(q => q.id === id);
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  INTERVIEW SESSION BUILDER                                                  */
/* ─────────────────────────────────────────────────────────────────────────── */

/**
 * Build a balanced interview session: picks n questions across categories.
 * Ensures no duplicate categories back-to-back where possible.
 *
 * @param {object} options
 * @param {'Easy'|'Medium'|'Hard'} options.difficulty  - Starting difficulty
 * @param {number}  [options.count=5]                  - Total questions in session
 * @param {string[]} [options.categories]              - Categories to draw from (default: all)
 * @param {string}   [options.companyStyle]            - Filter by company style
 * @returns {Question[]}
 */
export function buildInterviewSession({
  difficulty = 'Medium',
  count = 5,
  categories = CATEGORIES,
  companyStyle = null,
} = {}) {
  let pool = getQuestionsByDifficulty(difficulty);

  if (companyStyle) {
    const filtered = pool.filter(q => q.companyStyle === companyStyle);
    // Fall back to full difficulty pool if filter is too narrow
    pool = filtered.length >= count ? filtered : pool;
  }

  if (categories.length < CATEGORIES.length) {
    pool = pool.filter(q => categories.includes(q.category));
  }

  if (pool.length === 0) return [];

  // Shuffle and pick `count` unique questions, rotating categories
  const shuffled = shuffle([...pool]);
  const selected = [];
  const usedIds = new Set();
  let lastCategory = null;

  // First pass: prefer category alternation
  for (const q of shuffled) {
    if (selected.length >= count) break;
    if (!usedIds.has(q.id) && q.category !== lastCategory) {
      selected.push(q);
      usedIds.add(q.id);
      lastCategory = q.category;
    }
  }

  // Second pass: fill remaining slots without category constraint
  for (const q of shuffled) {
    if (selected.length >= count) break;
    if (!usedIds.has(q.id)) {
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  return selected;
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  ADAPTIVE DIFFICULTY ENGINE                                                 */
/* ─────────────────────────────────────────────────────────────────────────── */

/**
 * Suggest the next difficulty based on session performance.
 * Plug in your scoring model — this uses a simple threshold heuristic.
 *
 * @param {object} params
 * @param {'Easy'|'Medium'|'Hard'} params.currentDifficulty
 * @param {number} params.score          - Score for the last answer (0–100)
 * @param {number} [params.upThreshold]  - Score to move up (default 75)
 * @param {number} [params.downThreshold] - Score to drop down (default 40)
 * @returns {'Easy'|'Medium'|'Hard'}
 */
export function suggestNextDifficulty({
  currentDifficulty,
  score,
  upThreshold = 75,
  downThreshold = 40,
}) {
  const idx = DIFFICULTIES.indexOf(currentDifficulty);
  if (score >= upThreshold && idx < DIFFICULTIES.length - 1) return DIFFICULTIES[idx + 1];
  if (score < downThreshold && idx > 0)                       return DIFFICULTIES[idx - 1];
  return currentDifficulty;
}

/**
 * Get the next adaptive question given session history and last score.
 *
 * @param {object} params
 * @param {'Easy'|'Medium'|'Hard'} params.currentDifficulty
 * @param {number}   params.lastScore         - 0–100
 * @param {string[]} params.askedIds          - IDs of already-asked questions
 * @param {string[]} [params.preferredCategories]
 * @returns {{ question: Question, newDifficulty: string } | null}
 */
export function getNextAdaptiveQuestion({
  currentDifficulty,
  lastScore,
  askedIds = [],
  preferredCategories = CATEGORIES,
}) {
  const newDifficulty = suggestNextDifficulty({ currentDifficulty, score: lastScore });
  const pool = getQuestionsByDifficulty(newDifficulty)
    .filter(q => !askedIds.includes(q.id))
    .filter(q => preferredCategories.includes(q.category));

  if (!pool.length) return null;

  const question = pool[Math.floor(Math.random() * pool.length)];
  return { question, newDifficulty };
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  STATS & METADATA                                                           */
/* ─────────────────────────────────────────────────────────────────────────── */

/**
 * Get a summary of the question bank (counts by difficulty and category).
 * @returns {object}
 */
export function getBankStats() {
  const stats = {
    total: ALL_QUESTIONS.length,
    byDifficulty: {},
    byCategory: {},
    byCompanyStyle: {},
  };

  for (const q of ALL_QUESTIONS) {
    stats.byDifficulty[q.difficulty] = (stats.byDifficulty[q.difficulty] || 0) + 1;
    stats.byCategory[q.category]     = (stats.byCategory[q.category]     || 0) + 1;
    stats.byCompanyStyle[q.companyStyle] = (stats.byCompanyStyle[q.companyStyle] || 0) + 1;
  }

  return stats;
}

/**
 * Get all unique categories present in the bank.
 * @returns {string[]}
 */
export function getAvailableCategories() {
  return [...new Set(ALL_QUESTIONS.map(q => q.category))];
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  UTILITIES                                                                  */
/* ─────────────────────────────────────────────────────────────────────────── */

/** Fisher-Yates shuffle */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  NAMED EXPORTS (re-export raw datasets)                                     */
/* ─────────────────────────────────────────────────────────────────────────── */

export { easyQuestions, mediumQuestions, hardQuestions };

/* ─────────────────────────────────────────────────────────────────────────── */
/*  DEFAULT EXPORT                                                             */
/* ─────────────────────────────────────────────────────────────────────────── */

export default {
  questions: ALL_QUESTIONS,
  easy:   easyQuestions,
  medium: mediumQuestions,
  hard:   hardQuestions,

  // Query helpers
  getQuestionsByDifficulty,
  getQuestionsByCategory,
  getQuestionsByDifficultyAndCategory,
  getQuestionById,
  getRandomQuestion,
  getRandomQuestionByDifficulty,
  getRandomQuestionByCategory,

  // Session builders
  buildInterviewSession,
  getNextAdaptiveQuestion,
  suggestNextDifficulty,

  // Stats
  getBankStats,
  getAvailableCategories,
};
