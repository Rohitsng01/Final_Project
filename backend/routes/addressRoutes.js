const express = require('express');
const addressController = require('../controllers/addressController');
const auth = require('../middleware/auth');

const router = express.Router();

/**
 * Address Routes
 * All routes are protected with JWT auth middleware
 * Mounted at: /api/address
 */

// GET /api/address/my  →  Returns all saved addresses for the logged-in user
router.get('/my', auth, addressController.getMyAddresses);

// POST /api/address/add  →  Add a new address
router.post('/add', auth, addressController.addAddress);

// DELETE /api/address/remove  →  Remove an address by ID
router.delete('/remove', auth, addressController.deleteAddress);

module.exports = router;
