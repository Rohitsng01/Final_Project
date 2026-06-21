const express = require('express');
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

/**
 * User Routes
 */

// Protected Routes
router.get('/profile', auth, userController.getProfile);
router.put('/profile', auth, userController.updateProfile);

router.post('/address', auth, userController.addAddress);
router.get('/addresses', auth, userController.getAddresses);
router.delete('/address', auth, userController.deleteAddress);
// Aliases for frontend compatibility
router.post('/addresses', auth, userController.addAddress);
router.delete('/addresses', auth, userController.deleteAddress);

router.get('/orders', auth, userController.getOrderHistory);

module.exports = router;
