const express = require('express');
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');
const superAdminOnly = require('../middleware/superAdminOnly');
const upload = require('../middleware/upload');

const router = express.Router();

/**
 * Admin Routes - All protected and require admin role
 */

// Apply auth and role check to all routes
router.use(auth);
router.use(roleCheck(['admin', 'super_admin']));

// ============================================
// RESTAURANT MANAGEMENT
// ============================================

router.post('/restaurants', upload.single('image'), adminController.createRestaurant);
router.get('/restaurants', adminController.getAllRestaurants);
router.put('/restaurants/:id', upload.single('image'), adminController.updateRestaurant);
router.delete('/restaurants/:id', adminController.deleteRestaurant);

// ============================================
// FOOD ITEM MANAGEMENT
// ============================================

router.post('/food', upload.single('image'), adminController.createFoodItem);
router.get('/food', adminController.getAllFoodItems);
router.put('/food/:id', upload.single('image'), adminController.updateFoodItem);
router.delete('/food/:id', adminController.deleteFoodItem);

// ============================================
// ORDER MANAGEMENT
// ============================================

router.get('/orders', adminController.getAllOrders);
router.put('/orders/:id/status', adminController.updateOrderStatus);

// ============================================
// USER MANAGEMENT
// ============================================

router.get('/users', adminController.getAllUsers);
router.get('/user/:id/analytics', adminController.getUserAnalytics);

// Super Admin only routes — double-protected
router.delete('/users/:id', superAdminOnly, adminController.deleteUser);
router.put('/promote/:id', superAdminOnly, adminController.promoteUser);
router.put('/demote/:id', superAdminOnly, adminController.demoteUser);

// ============================================
// DASHBOARD & ML FORECASTING
// ============================================

router.get('/stats', adminController.getDashboardStats);
router.get('/ml/predictions', adminController.getMLPredictions);
router.post('/ml/predict-demand', adminController.predictFutureDemand);

module.exports = router;

