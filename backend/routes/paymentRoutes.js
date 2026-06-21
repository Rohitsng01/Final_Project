const express = require('express');
const paymentController = require('../controllers/paymentController');
const auth = require('../middleware/auth');

const router = express.Router();

/**
 * Payment Routes - Protected
 */

router.post('/create-order', auth, paymentController.createPaymentOrder);
router.post('/verify', auth, paymentController.verifyPayment);
router.post('/fail', auth, paymentController.failPayment);
router.get('/details/:orderId', auth, paymentController.getPaymentDetails);

module.exports = router;
