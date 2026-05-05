const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log('⚡ User connected:', socket.id);

  // Send a welcome notification
  socket.emit('notification', {
    id: Date.now(),
    title: "Chrono Connected",
    msg: "Real-time sync engine is active.",
    type: "info"
  });

  // Simulate periodic notifications
  const interval = setInterval(() => {
    const randomNotif = [
      { id: Date.now(), title: "Efficiency Boost", msg: "You've been productive for 2 hours!", type: "success" },
      { id: Date.now(), title: "Stretch Break", msg: "Time to stand up and move a bit.", type: "warning" },
      { id: Date.now(), title: "System Status", msg: "Background analysis complete.", type: "info" }
    ][Math.floor(Math.random() * 3)];

    socket.emit('notification', randomNotif);
  }, 30000); // Every 30 seconds

  socket.on('disconnect', () => {
    console.log('❌ User disconnected');
    clearInterval(interval);
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`🚀 Socket.io server running on http://localhost:${PORT}`);
});
