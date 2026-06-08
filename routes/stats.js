const express = require('express');
const router = express.Router();

const statsController = require('../controllers/statsController');

/**
 * @swagger
 * tags:
 *   - name: Stats
 *     description: Statistics operations
 */

/**
 * @swagger
 * /stats:
 *   get:
 *     summary: Get gallery statistics
 *     tags: [Stats]
 *     responses:
 *       200:
 *         description: Returns gallery statistics
 */

router.get('/', statsController.getStats);

module.exports = router;

