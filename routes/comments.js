const express = require('express');
const router = express.Router();
const authenticate = require("../middleware/authenticate");

const commentsController = require("../controllers/commentController");

router.post("/images/:imageId/comments", authenticate, commentsController.postComment);

module.exports = router;