require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Routes Placeholder
app.get('/', (req, res) => {
    res.send('DevBridge API is running...');
});

// Auth Routes
app.use('/api/auth', require('./routes/authRoutes'));
// User Routes
app.use('/api/users', require('./routes/userRoutes'));
// API Routes
app.use('/api/apis', require('./routes/apiRoutes'));
// Collaboration Routes
app.use('/api/collaborations', require('./routes/collaborationRoutes'));

// Socket.io connection
io.on('connection', (socket) => {
    console.log('a user connected:', socket.id);

    socket.on('join_room', (roomId) => {
        socket.join(roomId);
        console.log(`User ${socket.id} joined room ${roomId}`);
    });

    socket.on('send_message', (data) => {
        // data: { roomId, senderId, content, timestamp }
        io.to(data.roomId).emit('receive_message', data);
    });

    socket.on('disconnect', () => {
        console.log('user disconnected');
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
