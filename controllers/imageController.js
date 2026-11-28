const asyncHandler = require("express-async-handler");
const {body, validationResult} = require("express-validator");
const formidable = require("formidable");
const path = require("path");

const gallery = require("../models/gallery");
const user = require("../models/user");
const image = require("../models/image");
const comment = require("../models/comment");

const isValidId = id => typeof id === "string" && /^[a-f\d]{24}$/i.test(id);
const isAdmin = req => req.user.username === "admin";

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

        if (!isValidId(req.body.gallery)) {
            return res.status(400).send("Invalid gallery.");
        }

        try {
            if (!req.file) {
                return res.render("image_add_form", {
                    title: "Add Image",
                    errors: ["Choose file."],
                    galleries: await gallery.findForUser(req.user)
                });
            }

            const targetGallery = await gallery.findById(req.body.gallery).select("owner").exec();
            if (!targetGallery) {
                return res.status(404).send("Gallery not found.");
            }
            if (!isAdmin(req) && String(targetGallery.owner) !== String(req.user._id)) {
                return res.sendStatus(403);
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
   const imageId = req.body.image_id;
   if (!isValidId(imageId)) {
       return res.sendStatus(404);
   }

   const imageObj = await image.findById(imageId).populate("gallery").exec();
   if (!imageObj || !imageObj.gallery) {
       return res.sendStatus(404);
   }
   if (!isAdmin(req) && String(imageObj.gallery.owner) !== String(req.user._id)) {
       return res.sendStatus(403);
   }

   const targetGalleryId = req.body.gallery_id;
   if (!isValidId(targetGalleryId)) {
       return res.status(400).send("Invalid gallery.");
   }
   const targetGallery = await gallery.findById(targetGalleryId).select("owner").exec();
   if (!targetGallery) {
       return res.sendStatus(404);
   }
   if (!isAdmin(req) && String(targetGallery.owner) !== String(req.user._id)) {
       return res.sendStatus(403);
   }

   const update = {
       name: req.body.name,
       description: req.body.description,
       gallery: targetGalleryId,
   }

   const filter = { _id: imageId, gallery: imageObj.gallery._id };
   const doc = await image.findOneAndUpdate(filter, update, { runValidators: true });

    if (doc) {
        res.redirect(`../galleries/${targetGalleryId}`);
    } else {
        res.sendStatus(404);
    }
});

exports.postImageDelete = asyncHandler(async (req, res, next) => {
    const imageId = req.body.image_id;
    if (!isValidId(imageId)) {
        return res.sendStatus(404);
    }

    const imageObj = await image.findById(imageId).populate("gallery").exec();
    if (!imageObj || !imageObj.gallery) {
        return res.sendStatus(404);
    }
    if (!isAdmin(req) && String(imageObj.gallery.owner) !== String(req.user._id)) {
        return res.sendStatus(403);
    }

    const doc = await image.findOneAndDelete({
        _id: imageId,
        gallery: imageObj.gallery._id
    });

    if (doc) {
        await comment.deleteMany({ image: imageId });
        res.redirect(`../galleries/${imageObj.gallery._id}`);
    } else {
        res.sendStatus(404);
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