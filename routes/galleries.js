var express = require('express');
var router = express.Router();
const authenticate = require('../middleware/authenticate');

const galleryController = require("../controllers/galleryController");

router.get("/", galleryController.getGalleryList);
router.get("/gallery_add", authenticate, galleryController.getGalleryAdd);
router.post("/gallery_add", authenticate, galleryController.postGalleryAdd);
router.get("/gallery_browse", authenticate, galleryController.getGalleryBrowse);
router.post("/gallery_browse", authenticate, galleryController.postGalleryBrowse);
// router.get("/gallery_update", authenticate, galleryController.getGalleryUpdate);
// router.post("/gallery_update", authenticate, galleryController.postGalleryUpdate);
router.get("/your_galleries", authenticate, galleryController.getYourGalleries);
router.get("/gallery_delete", authenticate, galleryController.getGalleryDelete);

module.exports = router;