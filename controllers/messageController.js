const { createMessage, getChatMessages, markMessagesAsRead } = require('../services/messageService');

/**
 * Send a new message in a chat
 */
const sendMessage = async (req, res) => {
    try {
        const { chatId, content } = req.body;

        if (!chatId || !content) {
            return res.status(400).json({ message: "Chat ID and content are required" });
        }

        const message = await createMessage(chatId, req.user._id, content);

        res.status(201).json(message);
    } catch (err) {
        console.error("Error in sendMessage:", err);
        res.status(500).json({ message: err.message });
    }
};

/**
 * Get all decrypted messages of a chat
 */
const getMessages = async (req, res) => {
    try {
        const { chatId } = req.params;

        const messages = await getChatMessages(chatId);

        res.status(200).json(messages);
    } catch (err) {
        console.error("Error in getMessages:", err);
        res.status(500).json({ message: err.message });
    }
};

/**
 * Mark all messages in a chat as read by the current user
 */
const readMessages = async (req, res) => {
    try {
        const { chatId } = req.params;

        await markMessagesAsRead(chatId, req.user._id);

        res.json({ message: "Messages marked as read" });
    } catch (err) {
        console.error("Error in readMessages:", err);
        res.status(500).json({ message: err.message });
    }
};

module.exports = { sendMessage, getMessages, readMessages };
