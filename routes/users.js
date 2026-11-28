const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const authenticate = require('../middleware/authenticate');
const requireAdmin = require('../middleware/requireAdmin');

/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: Operations on users
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: User list
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Returns list of users
 */

router.get('/', userController.userList);

/**
 * @swagger
 * /users/user_add:
 *   get:
 *     summary: Get user add form
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Returns user add form
 */

router.get('/user_add', userController.getUserAdd);

/**
 * @swagger
 * /users/user_add:
 *   post:
 *     summary: Create new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *                 format: password
 *               picture:
 *                 type: string
 *                 format: binary
 *             required:
 *               - first_name
 *               - last_name
 *               - username
 *               - password
 *               - picture
 *     responses:
 *       200:
 *         description: User created successfully
 *       400:
 *         description: Validation error
 */

router.post('/user_add', userController.postUserAdd);

/**
 * @swagger
 * /users/user_login:
 *   get:
 *     summary: Get login form
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Returns login form
 */

router.get('/user_login', userController.getUserLogin);

/**
 * @swagger
 * /users/user_login:
 *   post:
 *     summary: User login
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *                 format: password
 *             required:
 *               - username
 *               - password
 *     responses:
 *       200:
 *         description: Login successful, redirects to images
 *       401:
 *         description: Invalid credentials
 */

router.post('/user_login', userController.postUserLogin);

/**
 * @swagger
 * /users/user_logout:
 *   get:
 *     summary: User logout
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logout successful
 */

router.get('/user_logout', userController.getUserLogout);

/**
 * @swagger
 * /users/user_delete:
 *   post:
 *     summary: Delete user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *             properties:
 *               user_id:
 *                 type: string
 *     responses:
 *       302:
 *         description: Redirects to the user list after deletion
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 */

router.post('/user_delete', authenticate, requireAdmin, userController.postUserDelete);

module.exports = router;
