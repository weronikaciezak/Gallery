const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {
    try {
        const token = req.cookies.mytoken;
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        req.loggedUser = req.user.username;
        next();
    } catch (err) {
        res.redirect('/');
    }
};

module.exports = authenticate;
