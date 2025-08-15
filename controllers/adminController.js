const User = require('../models/User');

// Get all users (Admin only)
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-__v');
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Block (or Unblock) a user
const toggleBlockUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const { block } = req.body; // true = block, false = unblock

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.isBlocked = block;
        await user.save();

        res.json({ message: `User ${block ? 'blocked' : 'unblocked'} successfully` });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete a user
const deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        await User.deleteOne({ _id: userId });
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getAllUsers, toggleBlockUser, deleteUser };
