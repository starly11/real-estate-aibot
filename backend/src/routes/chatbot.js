const express = require('express');
const router = express.Router();
const { sendMessage, getSession } = require('../controllers/chatbotController');
const { chatRateLimiter } = require('../middleware/rateLimiter');

router.post('/', chatRateLimiter, sendMessage);
router.get('/session/:sessionId', getSession);

module.exports = router;
