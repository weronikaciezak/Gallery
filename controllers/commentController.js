const asyncHandler = require("express-async-handler");
const {body, validationResult} = require("express-validator");
const comment = require("../models/comment");

exports.postComment = [
    body("content")
        .trim()
        .notEmpty().withMessage("Content is required")
        .isLength({ min: 1 })
        .escape(),

    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({})
        }

        const newComment = new comment ({
            content: req.body.content,
            author: res.locals.loggedUser.username,
            image: req.params.imageId,
            createdAt: new Date(),
        });

        await newComment.save();

        res.redirect(`/images/image/${req.params.imageId}`);
    }
];