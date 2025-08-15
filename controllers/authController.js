const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Token generation helper
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Register or get existing user
const registerUser = async (req, res) => {
    try {
        const { name, phoneNumber } = req.body;

        if (!name || !phoneNumber) {
            return res.status(400).json({ message: 'Name and phone number are required' });
        }

        // Check if user already exists
        let user = await User.findOne({ phoneNumber });
        if (user) {
            return res.status(200).json({
                message: 'User already registered',
                user,
                token: generateToken(user._id)
            });
        }

        // Create new user
        user = await User.create({ name, phoneNumber });

        res.status(201).json({
            message: 'User registered successfully',
            user,
            token: generateToken(user._id)
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// (Optional) Generate token for an existing user by phone number (Admin aid)
const generateUserToken = async (req, res) => {
    try {
        const { phoneNumber } = req.body;
        if (!phoneNumber) {
            return res.status(400).json({ message: 'Phone number is required' });
        }
        const user = await User.findOne({ phoneNumber });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ token: generateToken(user._id), user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { registerUser, generateUserToken };
