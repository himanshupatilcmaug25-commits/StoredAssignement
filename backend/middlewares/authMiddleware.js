const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
  let token = req.headers.authorization;
  if (!token) return res.status(403).json({ message: "No token provided." });

  if (token.startsWith('Bearer ')) {
    token = token.slice(7, token.length).trimLeft();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized." });
  }
};

exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'System Administrator') {
    next();
  } else {
    res.status(403).json({ message: "Require Admin Role!" });
  }
};

exports.isStoreOwner = (req, res, next) => {
  if (req.user && req.user.role === 'Store Owner') {
    next();
  } else {
    res.status(403).json({ message: "Require Store Owner Role!" });
  }
};
