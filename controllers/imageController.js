const image = require("../models/image");
const formidable = require("formidable");
const path = require("path");

const asyncHandler = require("express-async-handler");
const {body, validationResult} = require("express-validator");
const gallery = require("../models/gallery");
const user = require("../models/user");

exports.getImageList = asyncHandler(async (req, res, next) => {
    const allImages = await image.find({}).exec();
    res.render("image_list", { title: "List fo all images:", image_list: allImages });
});

exports.getImageUpload = asyncHandler(async (req, res, next) => {
    res.render("image_upload_form", { title: "Upload Image: " });
})

exports.postImageUpload = asyncHandler(async (req, res, next) => {

    const form = new formidable.IncomingForm({
        uploadDir: path.join(__dirname, "../public/images"),
        multiples: false,
        keepExtensions: true
    });

    let messages = [];
    await form.parse(req, (err, fields, files) => {
        if (err) {
            messages.push("Image upload failed.");
        } else {
            messages.push("Image uploaded successfully.");
        }
        res.render("image_upload_form", {title: "Upload Image: ", messages: messages});
    })
})

exports.getImageAdd = asyncHandler(async (req, res, next) => {
    const isAdmin = req.user && req.user.username === "admin";
    let allGalleries;

    if (isAdmin) {
        allGalleries = await gallery.find({}).populate("owner").sort({ name: 1 }).exec();
    } else {
        allGalleries = await gallery.find({ owner: req.user._id }).populate("owner").sort({ name: 1 }).exec();
    }

    res.render("image_add_form", {
        messages: [],
        galleries: allGalleries,
        errors: [],
        title: "Add Image"
    });
})

exports.postImageAdd = [
    body("name")
        .trim()
        .notEmpty().withMessage("Image name is required")
        .isLength({ min: 2 })
        .escape(),
    body("description")
        .trim()
        .escape(),
    body("gallery"),
    body("image"),

    asyncHandler(async (req, res, next) => {
        const errors = validationResult(req);

        const allGalleries = await gallery.findForUser(req.user);

        if (!errors.isEmpty()) {
            return res.render("image_add_form", {
                title: "Add Image",
                galleries: allGalleries,
                errors: errors.array(),
                messages: []
            });
        }

        await new image({
            name: req.body.name,
            description: req.body.description,
            image: req.body.image,
            gallery: req.body.gallery,
        }).save();

        res.render("image_add_form", {
            title: "Add Image",
            galleries: allGalleries,
            errors: [],
            messages: ["Image added successfully."]
        });
    })
];
