const jwt = require("jsonwebtoken");

const setLoggedUser = (req, res, next) => {
  res.locals.loggedUser = null;
  res.locals.isAdmin = false;

  try {
    const token = req.cookies.mytoken;
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      res.locals.loggedUser = {
        _id: decoded._id,
        username: decoded.username,
        isAdmin: decoded.username === "admin"
      };
      res.locals.isAdmin = decoded.username === "admin";
    }
  } catch (err) {}

  next();
};

module.exports = setLoggedUser;

