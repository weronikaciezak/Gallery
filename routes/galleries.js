var express = require('express');
var router = express.Router();
const authenticate = require('../middleware/authenticate');

const galleryController = require("../controllers/galleryController");

/**
 * @swagger
 * tags:
 *   - name: Galleries
 *     description: Operation on galleries
 */

/**
 * @swagger
 * /galleries:
 *   get:
 *     summary: Gallery list
 *     tags: [Galleries]
 *     responses:
 *       200:
 *         description: Returns list of galleries
 */

/**
 * @swagger
 * /galleries/gallery_add:
 *   get:
 *     summary: Get gallery add form
 *     tags: [Galleries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Returns gallery add form
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /galleries/gallery_add:
 *   post:
 *     summary: Create new gallery
 *     tags: [Galleries]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Gallery created successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /galleries/gallery_browse:
 *   get:
 *     summary: Get gallery browse form
 *     tags: [Galleries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Returns gallery browse form
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /galleries/gallery_update:
 *   post:
 *     summary: Update gallery
 *     tags: [Galleries]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               gallery_id:
 *                 type: string
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Gallery updated successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /galleries/your_galleries:
 *   get:
 *     summary: Get your galleries
 *     tags: [Galleries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Returns list of user's galleries
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /galleries/gallery_delete:
 *   post:
 *     summary: Delete gallery
 *     tags: [Galleries]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - gallery_id
 *             properties:
 *               gallery_id:
 *                 type: string
 *     responses:
 *       302:
 *         description: Redirects to the user's galleries after deletion
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Gallery not found
 */

/**
 * @swagger
 * /galleries/{id}:
 *   get:
 *     summary: Get gallery images
 *     tags: [Galleries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Gallery ID
 *     responses:
 *       200:
 *         description: Returns gallery images
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Gallery not found
 */

router.get("/", galleryController.getGalleryList);
router.get("/gallery_add", authenticate, galleryController.getGalleryAdd);
router.post("/gallery_add", authenticate, galleryController.postGalleryAdd);
router.get("/gallery_browse", authenticate, galleryController.getGalleryBrowse);
router.post("/gallery_update", authenticate, galleryController.postGalleryUpdate);
router.get("/your_galleries", authenticate, galleryController.getYourGalleries);
router.post("/gallery_delete", authenticate, galleryController.postGalleryDelete);
router.get("/:id", authenticate, galleryController.getGallery);


module.exports = router;