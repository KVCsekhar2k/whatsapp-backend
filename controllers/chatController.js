const Chat = require('../models/Chat');
const User = require('../models/User');

// Create or get 1-1 chat
const accessChat = async (req, res) => {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
    }

    // Check if chat exists
    let chat = await Chat.findOne({
        participants: { $all: [req.user._id, userId] }
    }).populate('participants', 'name profilePicture');

    if (!chat) {
        chat = await Chat.create({
            participants: [req.user._id, userId]
        });
        chat = await chat.populate('participants', 'name profilePicture').execPopulate();
    }

    res.json(chat);
};

// Get user's chats
const getChats = async (req, res) => {
    const chats = await Chat.find({
        participants: { $in: [req.user._id] }
    })
    .populate('participants', 'name profilePicture')
    .populate('latestMessage')
    .sort({ updatedAt: -1 });

    res.json(chats);
};

module.exports = { accessChat, getChats };
