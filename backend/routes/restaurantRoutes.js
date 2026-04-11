const express = require('express');
const restaurantController = require('../controllers/restaurantController');

const router = express.Router();

/**
 * Restaurant Routes - Public access
 */

router.get('/', restaurantController.getAllRestaurants);
router.get('/:id', restaurantController.getRestaurantById);
router.get('/search', restaurantController.searchRestaurants);

module.exports = router;
