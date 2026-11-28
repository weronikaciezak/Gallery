const requireAdmin = (req, res, next) => {
    if (req.user?.username !== "admin") {
        return res.sendStatus(403);
    }

    next();
};

module.exports = requireAdmin;
