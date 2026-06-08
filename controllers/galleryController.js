const gallery = require("../models/gallery");
const user = require("../models/user");
const image = require("../models/image");

const asyncHandler = require("express-async-handler");
const { body, validationResult } = require("express-validator");
const {errors} = require("formidable");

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
    const selectedGalleryId = req.query.galleryId || req.params.id;
    const allGalleries = await gallery.find({}).exec();
    let selectedGallery;
    if (selectedGalleryId) {
        selectedGallery = await gallery.findById(selectedGalleryId).exec();
    } else {
        selectedGallery = await gallery.findOne({}).sort({ createdAt: -1 }).exec();
    }

    let images = [];
    if (selectedGallery) {
        images = await image.find({ gallery: selectedGallery._id }).populate({ path: "gallery", populate: { path: "owner" } }).exec();
    }

    res.render("gallery_browse", {
        galleries: allGalleries,
        selectedGallery: selectedGallery,
        images: images,

    });
});

exports.postGalleryBrowse = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    const galleryId = req.params.id || req.query.galleryId;

    const [allGalleries, selectedGallery, images] = await Promise.all([
        gallery.findForUser(req.user),
        gallery.findById(galleryId).populate("owner").populate('gallery').exec(),
        image.find({ gallery: galleryId }).exec()
    ]);

    res.render("gallery_browse", {
        messages: errors.isEmpty() ? [] : errors.array(),
        images: images,
        selectedGallery: selectedGallery,
        galleries: allGalleries
    });
});

exports.getGalleryUpdate = asyncHandler(async (req, res) => {
    const galleryObj = await gallery.findById(req.query.gallery_id);

    res.render("gallery_update", {
        title: "Update gallery",
        messages: [],
        gallery: galleryObj
    })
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
        res.render("gallery_update", {
            messages: ["Gallery update error"],
        })
    }
})

exports.getYourGalleries = asyncHandler(async (req, res) => {
    res.render("your_galleries", {
        galleries: await gallery.findForUser(req.user)
    })
});

exports.getGalleryDelete = asyncHandler(async (req, res) => {
    const galleryId = req.query.gallery_id;

    await image.deleteMany({ gallery: galleryId });

    const deletedGallery = await gallery.findByIdAndDelete(galleryId);

    if (deletedGallery) {
        res.redirect("../galleries/your_galleries");
    } else {
        res.render("your_galleries", {
            messages:  ["Gallery delete error."]
        });
    }
})