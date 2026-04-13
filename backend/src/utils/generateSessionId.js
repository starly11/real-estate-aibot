const crypto = require('crypto');

const generateSessionId = () => {
  return `session_${Date.now()}_${crypto.randomBytes(8).toString('hex')}`;
};

module.exports = { generateSessionId };
