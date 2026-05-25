var express = require('express');
var router = express.Router();
const authenticate = require('../middleware/authenticate');

const galleryController = require("../controllers/galleryController");

router.get("/", galleryController.getGalleryList);
router.get("/gallery_add", authenticate, galleryController.getGalleryAdd);
router.post("/gallery_add", authenticate, galleryController.postGalleryAdd);

module.exports = router;