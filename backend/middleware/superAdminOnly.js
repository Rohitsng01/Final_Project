/**
 * Super Admin Only Middleware
 * Uses isSuperAdmin flag from JWT token — no DB query needed
 */
const superAdminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  if (!req.user.isSuperAdmin) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Super Admin only.'
    });
  }
  next();
};

module.exports = superAdminOnly;
