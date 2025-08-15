const express = require('express');
const { accessChat, getChats } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, accessChat);
router.get('/', protect, getChats);

module.exports = router;
