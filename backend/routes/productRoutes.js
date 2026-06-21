const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  getProductsByCategory,
  searchProducts
} = require('../controllers/productController');

// Search route must come before /:id so it's not treated as an ID
router.get('/search', searchProducts);

router.get('/', getProducts);
router.get('/:id', getProductById);
router.get('/category/:name', getProductsByCategory);

module.exports = router;
