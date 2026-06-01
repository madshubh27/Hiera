function parseStructuredJson(result, fallback = {}) {
  if (!result) {
    return fallback;
  }

  if (result.json && typeof result.json === 'object') {
    return result.json;
  }

  if (typeof result.output === 'string') {
    try {
      return JSON.parse(result.output);
    } catch (error) {
      return fallback;
    }
  }

  return fallback;
}

module.exports = { parseStructuredJson };