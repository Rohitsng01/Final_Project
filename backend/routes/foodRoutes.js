const express = require('express');
const foodController = require('../controllers/foodController');

const router = express.Router();

/**
 * Food Routes - Public access
 */

router.get('/', foodController.getAllFood);
router.get('/:id', foodController.getFoodById);
router.get('/category/:category', foodController.getFoodByCategory);
router.get('/restaurant/:restaurantId', foodController.getFoodByRestaurant);
router.get('/search', foodController.searchFood);

module.exports = router;
