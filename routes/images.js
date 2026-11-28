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

/**
 * @swagger
 * tags:
 *   - name: Images
 *     description: Operations on images
 */

/**
 * @swagger
 * /images:
 *   get:
 *     summary: Image list
 *     tags: [Images]
 *     responses:
 *       200:
 *         description: Returns list of images
 */

router.get("/", imageController.getImageList);
/**
 * @swagger
 * /images/image_add:
 *   get:
 *     summary: Get image add form
 *     tags: [Images]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Returns image add form
 *       401:
 *         description: Unauthorized
 */

router.get("/image_add", authenticate, imageController.getImageAdd)

/**
 * @swagger
 * /images/image_add:
 *   post:
 *     summary: Upload new image
 *     tags: [Images]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               gallery_id:
 *                 type: string
 *     responses:
 *       200:
 *         description: Image uploaded successfully
 *       401:
 *         description: Unauthorized
 */

router.post("/image_add", authenticate, upload.single('image') , imageController.postImageAdd)

/**
 * @swagger
 * /images/image_update:
 *   post:
 *     summary: Update image
 *     tags: [Images]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               image_id:
 *                 type: string
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Image updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Image or target gallery not found
 */

router.post("/image_update", authenticate, imageController.postImageUpdate)

/**
 * @swagger
 * /images/image_delete:
 *   post:
 *     summary: Delete image
 *     tags: [Images]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - image_id
 *             properties:
 *               image_id:
 *                 type: string
 *     responses:
 *       302:
 *         description: Redirects to the image's gallery after deletion
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Image not found
 */

router.post("/image_delete", authenticate, imageController.postImageDelete)

/**
 * @swagger
 * /images/image/{id}:
 *   get:
 *     summary: Get image details
 *     tags: [Images]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Image ID
 *     responses:
 *       200:
 *         description: Returns image details
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Image not found
 */

router.get("/image/:id", imageController.getImageShow);

/**
 * @swagger
 * /images/all:
 *   get:
 *     summary: Get all images
 *     tags: [Images]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Returns all images
 *       401:
 *         description: Unauthorized
 */

router.get("/all", imageController.getImages);

module.exports = router;