const express = require('express');
const { getFriends, addFriend } = require('../controllers/friendController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', protect, getFriends);
router.post('/add', protect, addFriend);

module.exports = router;
