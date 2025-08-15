const User = require('../models/User');
const { Types } = require('mongoose');

// Shareable friend invite link could be: BASE_URL/api/friends/add?friendId=xxxx

// Get friend list
const getFriends = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('friends', 'name phoneNumber profilePicture');
        res.json(user.friends);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Add friend by ID (from link)
const addFriend = async (req, res) => {
    try {
        const { friendId } = req.body;

        if (!Types.ObjectId.isValid(friendId)) {
            return res.status(400).json({ message: 'Invalid friend ID' });
        }

        const user = await User.findById(req.user._id);
        const friend = await User.findById(friendId);

        if (!friend) return res.status(404).json({ message: 'Friend not found' });

        if (!user.friends.includes(friendId)) {
            user.friends.push(friendId);
            await user.save();
        }
        if (!friend.friends.includes(user._id)) {
            friend.friends.push(user._id);
            await friend.save();
        }

        res.json({ message: 'Friend added successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getFriends, addFriend };
