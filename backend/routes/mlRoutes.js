const express = require('express');
const mlController = require('../controllers/mlController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

const router = express.Router();

/**
 * ML Demand Prediction Route
 * GET /api/ml/predict
 * Protected: requires JWT authentication and either admin or super_admin role
 */
router.get('/predict', auth, roleCheck(['admin', 'super_admin']), mlController.predictDemand);

module.exports = router;
