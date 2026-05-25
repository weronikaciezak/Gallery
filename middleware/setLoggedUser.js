const jwt = require("jsonwebtoken");

const setLoggedUser = (req, res, next) => {
  res.locals.loggedUser = null;
  res.locals.isAdmin = false;

  try {
    const token = req.cookies.mytoken;
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      res.locals.loggedUser = decoded.username;
      res.locals.isAdmin = decoded.username === "admin";
    }
  } catch (err) {
    // Token invalid or expired - user not logged in
  }

  next();
};

module.exports = setLoggedUser;

