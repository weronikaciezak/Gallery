const user = require('../models/user');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");
const { body, validationResult } = require("express-validator");
const image = require("../models/image");
const gallery = require("../models/gallery");
const setLoggedUser = require("../middleware/setLoggedUser");
const { deleteImageFile } = require("../services/imageStorage");

exports.userList = asyncHandler(async (req, res) => {
    const allUsers = await user.find({}).exec();
    res.render('user_list', { title: "Gallery users", userList: allUsers });
});

exports.getUserAdd = asyncHandler(async (req, res) => {
    res.render('user_form', { title: "Add User", user: {}, errors: [], messages: [] });
});

exports.postUserAdd = [
    body("first_name")
        .trim()
        .isLength({ min: 2 })
        .withMessage("First name too short.")
        .escape(),

    body("last_name")
        .trim()
        .isLength({ min: 2 })
        .withMessage("Last name too short.")
        .escape(),

    body("username")
        .trim()
        .isLength({ min: 3 })
        .withMessage("Username must contain at least 3 characters")
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage("Username can contain only letters, numbers, and underscores.")
        .escape(),

    body("password")
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters long."),

    asyncHandler(async (req, res) => {
        const errors = validationResult(req);
        const bodyData = req.body || {};
        const passwordHash = await bcrypt.hash(req.body.password, 10);

        const formUser = {
            first_name: bodyData.first_name,
            last_name: bodyData.last_name,
            username: bodyData.username,
            password: passwordHash,
            // picture_path: '/profile-pictures/' + req.file.filename
        };

        if (!errors.isEmpty()) {
            return res.render("user_form", {
                title: "Add User",
                user: formUser,
                errors: errors.array(),
                messages: []
            });
        }

        const userExists = await user.findOne({ username: formUser.username }).exec();
        if (userExists) {
            return res.render("user_form", {
                title: "Add User",
                user: formUser,
                errors: [{ msg: "Username already exists." }],
                messages: []
            });
        }

        await new user(formUser).save();

        return res.render("user_form", {
            title: "Add User",
            user: {},
            errors: [],
            messages: ["User added successfully."]
        });
    }),
];

exports.getUserLogin = (req, res) => {
    res.render('user_login_form', { title: "Login" });
};

exports.postUserLogin = asyncHandler(async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const foundUser = await user.findOne({ username }).exec();

    if (!foundUser) {
        return res.render("user_login_form", {
            title: "Login",
            errors: ["No user found!"]
        });
    }

    const passwordMatch = await bcrypt.compare(password, foundUser.password);

    if (!passwordMatch) {
        return res.render("user_login_form", {
            title: "Login",
            errors: ["Bad password!"]
        });
    }

    const token = jwt.sign({
        username: foundUser.username,
        _id: foundUser._id
    }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.cookie('mytoken', token, { maxAge: 600000 });

    return res.redirect("../images/all");
});

exports.getUserLogout = asyncHandler(async (req, res) => {

    res.clearCookie('mytoken');
    res.render('user_logout_form', { title: "Gallery", loggedUser: req.loggedUser });
});

exports.postUserDelete = asyncHandler(async (req, res) => {
    const userId = req.body.user_id;
    const userGalleries = await gallery.find({ owner: userId }).select('_id').exec();

    const galleryIds = userGalleries.map(g => g._id);

    if (galleryIds.length > 0) {
        const userImages = await image.find({ gallery: { $in: galleryIds } }).select("path").exec();
        await Promise.all(userImages.map(deleteImageFile));
        await image.deleteMany({ gallery: { $in: galleryIds } });
    }
    await gallery.deleteMany({ owner: userId });

    const deletedUser = await user.findByIdAndDelete(userId);

    if (deletedUser) {
        res.redirect("/users");
    } else {
        res.render("users", {
            messages: ["User delete error."]
        });
    }
});
