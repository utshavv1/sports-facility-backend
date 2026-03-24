const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');
const { uploadAvatar } = require('../middleware/upload.middleware');

router.post('/register', userController.register);
router.post('/login', userController.login);
router.post('/logout', protect, userController.logout);
router.get('/profile', protect, userController.getProfile);
router.put('/profile', protect, uploadAvatar.single('avatar'), userController.updateProfile);
router.post('/change-password', protect, userController.changePassword);
router.get('/', protect, adminOnly, userController.getAllUsers);
router.delete('/:id', protect, adminOnly, userController.deactivateUser);

module.exports = router;