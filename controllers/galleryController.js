const gallery = require("../models/gallery");
const user = require("../models/user");
const image = require("../models/image");
const comment = require("../models/comment");

const asyncHandler = require("express-async-handler");
const { body, validationResult } = require("express-validator");
const {errors} = require("formidable");
const { deleteImageFile } = require("../services/imageStorage");

const renderGalleryForm = async (res, data = {}, errors = [], messages = []) => {
    const allUsers = await user.find().sort({ last_name: 1 }).exec();
    res.render("gallery_form", {
        title: "Add Gallery",
        users: allUsers,
        gallery: data,
        errors: errors,
        messages: messages
    });
};

exports.getGalleryList = asyncHandler(async (req, res) => {
    const allGalleries = await gallery.find({}).populate("owner").exec();
    res.render("gallery_list", { title: "All galleries:", gallery_list: allGalleries });
});

exports.getGalleryAdd = asyncHandler(async (req, res) => {
    await renderGalleryForm(res);
});

exports.postGalleryAdd = [
    body("name").trim().isLength({ min: 2 }).withMessage("Gallery name too short").escape(),
    body("description").trim().escape(),
    body("owner").custom((value, { req }) => {
        if (req.res.locals.isAdmin && (!value || value.trim() === "")) {
            throw new Error("Owner is required for admin");
        }
        return true;
    }),

    asyncHandler(async (req, res) => {
        const errors = validationResult(req);
        const ownerId = res.locals.isAdmin ? req.body.owner : req.user._id;

        const formGallery = {
            name: req.body.name || "",
            description: req.body.description || "",
            owner: ownerId,
        };

        if (!errors.isEmpty()) {
            return await renderGalleryForm(res, formGallery, errors.array());
        }

        await new gallery(formGallery).save();
        await renderGalleryForm(res, {}, [], ["Gallery added successfully."]);
    }),
];

exports.getGalleryBrowse = asyncHandler(async (req, res) => {
    const allGalleries = await gallery.find({}).populate("owner").exec();

    await Promise.all(allGalleries.map(gal =>
        image.find({ gallery: gal._id })
            .sort({ createdAt: -1 })
            .exec()
            .then(images => { gal.images = images; })
    ));

    res.render("get_galleries", {
        galleries: allGalleries,
        yourGalleries: false
    });
});


exports.postGalleryUpdate = asyncHandler(async (req, res) => {
    const filter = { _id: req.query.gallery_id };
    const update = {
        name: req.body.name,
        description: req.body.description
    }

    let doc = await gallery.findOneAndUpdate(filter, update);

    if(doc) {
        res.redirect("../galleries/your_galleries");
    } else {
        res.render("get_galleries", {
            messages:  ["Gallery delete error."]
        });
    }
})

exports.getYourGalleries = asyncHandler(async (req, res) => {
    const userGalleries = await gallery.findForUser(req.user);

    await Promise.all(userGalleries.map(gal =>
        image.find({ gallery: gal._id })
            .sort({ createdAt: -1 })
            .exec()
            .then(images => { gal.images = images; })
    ));

    res.render("get_galleries", {
        galleries: userGalleries,
        yourGalleries: true
    })
});

exports.getGalleryDelete = asyncHandler(async (req, res) => {
    const galleryId = req.query.gallery_id;

    const galleryImages = await image.find({ gallery: galleryId }).select("_id").exec();
    const imageIds = galleryImages.map(img => img._id);

    const galleryImageFiles = await image.find({ gallery: galleryId }).select("path").exec();
    await Promise.all(galleryImageFiles.map(deleteImageFile));
    await comment.deleteMany({ image: { $in: imageIds } });
    await image.deleteMany({ gallery: galleryId });

    const deletedGallery = await gallery.findByIdAndDelete(galleryId);

    if (deletedGallery) {
        res.redirect("../galleries/your_galleries");
    } else {
        res.render("get_galleries", {
            messages: ["Gallery delete error."]
        });
    }
});

exports.getGallery = asyncHandler(async (req, res) => {
    const galleryId = req.params.id;

    const galleryObj = await gallery.findById(galleryId).populate("owner").exec();
    if (!galleryObj) {
        return res.status(404).send("Gallery not found");
    }

    res.render("images_show", {
        title: galleryObj.name,
        galleries: await gallery.findForUser(req.user),
        images: await image.find({ gallery: galleryId }).sort({ updatedAt: -1 }).populate("gallery").exec()
    })
});