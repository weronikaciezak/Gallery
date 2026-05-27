var express = require('express');
var router = express.Router();
const authenticate = require("../middleware/authenticate");

const imageController = require("../controllers/imageController");

router.get("/", imageController.getImageList);
router.get("/image_upload", authenticate, imageController.getImageUpload);
router.post("/image_upload", authenticate, imageController.postImageUpload);
router.get("/image_add", authenticate, imageController.getImageAdd)
router.post("/image_add", authenticate, imageController.postImageAdd)

module.exports = router;