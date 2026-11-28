const asyncHandler = require("express-async-handler");
const {body, validationResult} = require("express-validator");
const formidable = require("formidable");
const path = require("path");

const gallery = require("../models/gallery");
const user = require("../models/user");
const image = require("../models/image");
const comment = require("../models/comment");

exports.getImageList = asyncHandler(async (req, res, next) => {
    const allImages = await image.find({}).exec();
    res.render("image_list", { title: "List fo all images:", image_list: allImages });
});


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
                    errors: ["Choose file."],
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
                messages: ["Image saved successfully!"],
                galleries: await gallery.findForUser(req.user)
            });
        } catch (err) {
            console.error(err);
            res.status(500).send("Database error.");
        }
    }
];

exports.postImageUpdate = asyncHandler(async (req, res, next) => {
   const filter = { _id: req.query.image_id };
   const currentGalleryId = req.query.current_gallery_id;

   const update = {
       name: req.body.name,
       description: req.body.description,
       gallery: req.body.gallery_id,
   }

   let doc = await image.findOneAndUpdate(filter, update);

    if (doc) {
        if (currentGalleryId) {
            res.redirect(`../galleries/${currentGalleryId}`);
        } else {
            res.redirect(`../galleries/${currentGalleryId}`);
        }
    } else {
        res.send('Image update error');
    }
});

exports.getImageDelete = asyncHandler(async (req, res, next) => {
    const filter = { _id: req.query.image_id };
    const currentGalleryId = req.query.current_gallery_id;

    let doc = await image.findOneAndDelete(filter);

    if (doc) {
        await comment.deleteMany({ image: req.query.image_id });

        if (currentGalleryId) {
            res.redirect(`../galleries/${currentGalleryId}`);
        } else {
            res.redirect("../galleries/");
        }
    } else {
        res.send('Image not deleted');
    }
});

exports.getImageShow = asyncHandler(async (req, res, next) => {
    const imageObj = await image.findOne({_id: req.params.id }).populate('gallery').exec();

    if (!imageObj) {
        return res.status(404).send("Image not found");
    }

    res.render("image_show", {
        image: imageObj,
        comments: await comment.findForImage(imageObj._id),
    });
});

exports.getImages = asyncHandler(async (req, res, next) => {
    res.render("discover", {
        images: await image.find({}).sort({ updatedAt: -1 }).populate({ path: "gallery", populate: { path: "owner" } }).exec(),
    })
});