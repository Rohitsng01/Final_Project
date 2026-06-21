const express = require('express');
const chatbotController = require('../controllers/chatbotController');
const optionalAuth = require('../middleware/optionalAuth');

const router = express.Router();

router.post('/query', optionalAuth, chatbotController.handleQuery);

module.exports = router;
