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
    const allGalleries = await gallery.findForUser(req.user);

    res.render("image_add_form", {
        title: "Add Image",
        messages: [],
        galleries: allGalleries,
        errors: []
    });
})

exports.postImageAdd = [
    body("name")
        .trim()
        .notEmpty().withMessage("Image name is required")
        .isLength({ min: 2 })
        .escape(),
    body("description").trim().escape(),
    body("gallery").notEmpty().withMessage("Gallery is required").escape(),

    async (req, res, next) => {
        console.log("Body:", req.body);
        console.log("File:", req.file);

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.render("image_add_form", {
                title: "Add Image",
                messages: errors.array().map(err => err.msg),
                galleries: await gallery.findForUser(req.user)
            });
        }

        try {
            if (!req.file) {
                return res.render("image_add_form", {
                    title: "Add Image",
                    errors: ["Proszę wybrać plik."],
                    galleries: await gallery.findForUser(req.user)
                });
            }

            const newImage = new image({
                name: req.body.name,
                description: req.body.description,
                path: '/images/' + req.file.filename,
                gallery: req.body.gallery
            });

            await newImage.save();

            res.render("image_add_form", {
                title: "Add Image",
                messages: ["Obrazek zapisany pomyślnie!"],
                galleries: await gallery.findForUser(req.user)
            });
        } catch (err) {
            console.error(err);
            res.status(500).send("Błąd podczas zapisu do bazy danych.");
        }
    }
];