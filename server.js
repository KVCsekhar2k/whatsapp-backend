const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const http = require('http');
const { Server } = require('socket.io');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require('./routes/authRoutes');
const friendRoutes = require('./routes/friendRoutes');
const chatRoutes = require('./routes/chatRoutes');
const messageRoutes = require('./routes/messageRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/friends', friendRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/admin', adminRoutes);

// Basic test route
app.get('/', (req, res) => {
    res.send('🚀 Backend API is running...');
});

// Create HTTP server & integrate Socket.IO
const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: '*' }
});

io.on('connection', (socket) => {
    console.log('🔌 User connected:', socket.id);

    // Join user personal room
    socket.on('join', (userId) => {
        socket.join(userId);
        console.log(`User ${userId} joined personal room`);
    });

    // Join chat room
    socket.on('join_chat', (chatId) => {
        socket.join(chatId);
        console.log(`Joined chat: ${chatId}`);
    });

    // Send message real-time
    socket.on('send_message', (message) => {
        io.to(message.chat).emit('receive_message', message);
    });

    // Typing indicators
    socket.on('typing', (chatId) => socket.to(chatId).emit('typing'));
    socket.on('stop_typing', (chatId) => socket.to(chatId).emit('stop_typing'));

    socket.on('disconnect', () => {
        console.log('❌ User disconnected');
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});
