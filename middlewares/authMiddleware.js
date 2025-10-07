// middlewares/authMiddleware.js
const passport = require('passport');

exports.protect = passport.authenticate('jwt', { session: false });

exports.roleMiddleware = (roles) => (req, res, next) => {
  if (roles.includes(req.user.role)) {
    return next();
  }
  res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
};

exports.authorizeOwnAccess = (idParam = 'id') => (req, res, next) => {
  const resourceId = req.params[idParam];
  if (req.user.role === 'admin' || req.user.role === 'doctor' || (req.user.role === 'patient' && req.user.profileId.toString() === resourceId)) {
    return next();
  }
  res.status(403).json({ message: 'Forbidden: You can only access your own data' });
};