const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');

exports.protect = (req, res, next) => {
  let token;
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer')) {
    token = header.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route',
    });
  }

  try {
    if (!jwtConfig.secret) {
      return res.status(500).json({
        success: false,
        message: 'Server misconfiguration',
      });
    }
    const decoded = jwt.verify(token, jwtConfig.secret);
    req.user = { id: decoded.id };
    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route',
    });
  }
};
