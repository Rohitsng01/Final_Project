const express = require('express');
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');
const superAdminOnly = require('../middleware/superAdminOnly');

const router = express.Router();

/**
 * Super Admin Routes
 * Protected with Token verification, Admin verification, and Super Admin verification
 */
router.use(auth);
router.use(roleCheck(['admin', 'super_admin'])); // Acts as isAdmin
router.use(superAdminOnly); // Acts as isSuperAdmin

// PUT /api/superadmin/promote/:id
router.put('/promote/:id', adminController.promoteUser);

// PUT /api/superadmin/demote/:id
router.put('/demote/:id', adminController.demoteUser);

// DELETE /api/superadmin/delete-user/:id
router.delete('/delete-user/:id', adminController.deleteUser);

module.exports = router;
