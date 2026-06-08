const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
router.get('/', userController.userList);
router.get('/user_add', userController.getUserAdd);
router.post('/user_add', userController.postUserAdd);
router.get('/user_login', userController.getUserLogin);
router.post('/user_login', userController.postUserLogin);
router.get('/user_logout', userController.getUserLogout);
router.get('/user_delete', userController.getUserDelete);

module.exports = router;
