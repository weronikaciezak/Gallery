var express = require('express');
var router = express.Router();
const authenticate = require("../middleware/authenticate");
const multer = require('multer');
const path = require('path');
const imageController = require("../controllers/imageController");

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'public/images'),
    filename: (req, file, cb) => {
        // const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        // cb(null, uniqueSuffix + path.extname(file.originalname));
        cb(null, file.originalname);
    }
});
const upload = multer({ storage: storage });

router.get("/", imageController.getImageList);
router.get("/image_upload", authenticate, imageController.getImageUpload);
router.post("/image_upload", authenticate, imageController.postImageUpload);
router.get("/image_add", authenticate, imageController.getImageAdd)
router.post("/image_add", authenticate, upload.single('image') , imageController.postImageAdd)
router.get("/image_update", authenticate, imageController.getImageUpdate)
router.post("/image_update", authenticate, imageController.postImageUpdate)
router.get("/image_delete", authenticate, imageController.getImageDelete)
router.get("/image_show", authenticate, imageController.getImageShow)

module.exports = router;