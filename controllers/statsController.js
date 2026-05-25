const User = require('../models/user');
const Gallery = require('../models/gallery');
const Image = require('../models/image');
const asyncHandler = require('express-async-handler');

exports.getStats = asyncHandler(async (req, res, next) => {
    const userCount = await User.countDocuments({});
    const galleryCount = await Gallery.countDocuments({});
    const imageCount = await Image.countDocuments({});

    res.render('stats', {
        title: "Gallery statistics",
        stats: {
            users: userCount,
            galleries: galleryCount,
            images: imageCount
        }
    });
});
