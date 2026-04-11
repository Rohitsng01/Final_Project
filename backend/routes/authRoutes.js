const express = require('express');
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

/**
 * Authentication Routes
 */

// Public Routes
router.post('/register', authController.register);
router.post('/login', authController.login);

//  Protected Routes
router.get('/me', auth, authController.getCurrentUser);

module.exports = router;
