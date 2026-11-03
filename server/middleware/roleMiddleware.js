/**
 * Role-Based Access Control (RBAC) Middleware
 * Enforces role restrictions between 'admin' (full access) and 'staff' (limited access).
 */

const requireRole = (allowedRoles = ['admin']) => {
  return (req, res, next) => {
    if (!req.admin) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please log in.',
      });
    }

    const userRole = req.admin.role || 'admin';
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. This operation requires '${allowedRoles.join(' or ')}' privileges. Your current role is '${userRole}'.`,
      });
    }

    next();
  };
};

const requireAdmin = requireRole(['admin']);

module.exports = {
  requireRole,
  requireAdmin,
};

