function normalizeAnswerText(value = '') {
  return String(value || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

module.exports = { normalizeAnswerText };