const jwt = require('jsonwebtoken');

// Bouncer 1: Checks if the user is logged in at all
exports.protect = (req, res, next) => {
  // Look for the token in the headers
  let token = req.header('Authorization');

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    // The token usually comes in as "Bearer eyJhbGci..." so we split it to get just the token
    if (token.startsWith('Bearer ')) {
      token = token.split(' ')[1];
    }

    // Verify the token using your secret key from the .env file
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach the decoded user info (id and role) to the request object
    req.user = decoded; 
    next(); // Let the request pass to the next stage
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Bouncer 2: Checks if the logged-in user is an Admin
exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next(); // Let them pass
  } else {
    res.status(403).json({ message: 'Access denied. Admins only.' });
  }
};