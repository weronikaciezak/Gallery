const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /:
 *   get:
 *     summary: Home page
 *     tags: [Home]
 *     responses:
 *       200:
 *         description: Returns home page
 */

router.get('/', function(req, res, next) {
  res.redirect('/images/all');
});

module.exports = router;
