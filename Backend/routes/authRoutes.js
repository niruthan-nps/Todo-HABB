const express = require('express');
const router = express.Router();
const {
  signup,
  login,
  getProfile,
  updateProfile,
  uploadProfileImage
} = require('../controllers/authController');
const auth = require('../middlewares/authMiddleware');
const upload = require('../middlewares/upload');

router.post('/signup', signup);
router.post('/login', login);
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.post('/upload-avatar', auth, upload.single('image'), uploadProfileImage);

module.exports = router;
