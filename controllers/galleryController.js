const gallery = require("../models/gallery");
const user = require("../models/user");

const asyncHandler = require("express-async-handler");
const { body, validationResult } = require("express-validator");

exports.getGalleryList = asyncHandler(async (req, res) => {
    const allGalleries = await gallery.find({}).populate("owner").exec();
    res.render("gallery_list", { title: "All galleries:", gallery_list: allGalleries });
});

exports.getGalleryAdd = asyncHandler(async (req, res) => {
    const allUsers = await user.find().sort({ last_name: 1 }).exec();
    const isAdmin = req.user && req.user.username === "admin";

    res.render("gallery_form", {
        title: "Add Gallery",
        users: allUsers,
        gallery: {},
        errors: [],
        messages: [],
        isAdmin: isAdmin,
        loggedUser: req.user.username
    });
});

exports.postGalleryAdd = [
    body("name")
        .trim()
        .isLength({ min: 2 })
        .withMessage("Gallery name too short")
        .escape(),
    body("description")
        .trim()
        .escape(),
    body("owner")
        .custom(async (value, { req }) => {
            const isAdmin = req.user && req.user.username === "admin";
            if (isAdmin && (!value || value.trim() === "")) {
                throw new Error("Owner is required for admin");
            }
        }),

    asyncHandler(async (req, res) => {
        const errors = validationResult(req);
        const bodyData = req.body || {};
        const isAdmin = req.user && req.user.username === "admin";
        const ownerId = isAdmin ? (bodyData.owner || "") : req.user._id;

        const formGallery = {
            name: bodyData.name || "",
            description: bodyData.description || "",
            owner: ownerId,
        };

        if (!errors.isEmpty()) {
            const allUsers = await user.find().sort({ last_name: 1 }).exec();
            return res.render("gallery_form", {
                title: "Add Gallery",
                users: allUsers,
                gallery: formGallery,
                errors: errors.array(),
                messages: [],
                isAdmin: isAdmin,
                loggedUser: req.user.username
            });
        }

        await new gallery(formGallery).save();

        const allUsers = await user.find().sort({ last_name: 1 }).exec();
        return res.render("gallery_form", {
            title: "Add Gallery",
            users: allUsers,
            gallery: {},
            errors: [],
            messages: ["Gallery added successfully."],
            isAdmin: isAdmin,
            loggedUser: req.user.username
        });
    }),
];
