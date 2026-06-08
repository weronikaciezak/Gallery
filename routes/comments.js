const express = require('express');
const router = express.Router();
const authenticate = require("../middleware/authenticate");

const commentsController = require("../controllers/commentController");

/**
 * @swagger
 * tags:
 *   - name: Comments
 *     description: Operations on comments
 */

/**
 * @swagger
 * /comments/images/{imageId}/comments:
 *   post:
 *     summary: Add comment to image
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: imageId
 *         schema:
 *           type: string
 *         required: true
 *         description: Image ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               text:
 *                 type: string
 *             required:
 *               - text
 *     responses:
 *       200:
 *         description: Comment added successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Image not found
 */

router.post("/images/:imageId/comments", authenticate, commentsController.postComment);

module.exports = router;