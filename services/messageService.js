const Message = require('../models/Message');
const Chat = require('../models/Chat');
const encrypt = require('../utils/encrypt');
const decrypt = require('../utils/decrypt');

/**
 * Create and store an encrypted message.
 * @param {String} chatId - The chat's ID.
 * @param {String} senderId - Sender's user ID.
 * @param {String} content - Plain text message.
 * @returns {Object} The saved Message document.
 */
async function createMessage(chatId, senderId, content) {
    const { iv, encryptedData } = encrypt(content);

    const message = await Message.create({
        chat: chatId,
        sender: senderId,
        content: encryptedData,
        iv,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days expiry
    });

    // Update latest message in Chat document
    await Chat.findByIdAndUpdate(chatId, { latestMessage: message._id });

    // Populate sender & chat fields for UI use
    return await message.populate('sender', 'name profilePicture');
}

/**
 * Retrieve all decrypted messages for a chat.
 * @param {String} chatId - The chat's ID.
 * @returns {Array} Array of decrypted message objects.
 */
async function getChatMessages(chatId) {
    const messages = await Message.find({ chat: chatId })
        .populate('sender', 'name profilePicture')
        .sort({ createdAt: 1 });

    return messages.map(msg => {
        try {
            return {
                ...msg._doc,
                content: decrypt(msg.content, msg.iv, msg.authTag)
            };
        } catch (error) {
            console.error(`Failed to decrypt message ${msg._id}:`, error);
            return {
                ...msg._doc,
                content: '[Message could not be decrypted]'
            };
        }
    });
}

/**
 * Mark one or all messages as read by a specific user.
 * @param {String} chatId 
 * @param {String} userId 
 */
async function markMessagesAsRead(chatId, userId) {
    await Message.updateMany(
        { chat: chatId, readBy: { $ne: userId } },
        { $push: { readBy: userId } }
    );
}

module.exports = {
    createMessage,
    getChatMessages,
    markMessagesAsRead
};
