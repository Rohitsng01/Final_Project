const express = require('express');
const foodController = require('../controllers/foodController');

const router = express.Router();

/**
 * Food Routes - Public access
 */

router.get('/', foodController.getAllFood);
router.get('/search', foodController.searchFood);
router.get('/category/:category', foodController.getFoodByCategory);
router.get('/restaurant/:restaurantId', foodController.getFoodByRestaurant);
router.get('/recommended', foodController.getRecommendedFood);
router.get('/:id', foodController.getFoodById);

module.exports = router;
