require('dotenv').config();

const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const token = req.cookies.token;
  // get the user token from the cookies sent in the request

  if (!token) return res.status(401).json({ message: "Authentication required" });
  // if the token does not exist return 401

  // the user parameter is the decoded payload (username)
  jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
    // verify the user token againt the secret key and return an error
    // if the request is bad
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    // adds users username to the request
    req.user = user;
    next();
  });
}

module.exports = authenticateToken;