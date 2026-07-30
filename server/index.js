const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();

const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
].filter(Boolean);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowedOrigins.includes(origin)) return true;

  try {
    const { hostname, protocol } = new URL(origin);
    return protocol === 'https:' && hostname.endsWith('.onrender.com');
  } catch {
    return false;
  }
}

const corsOptions = {
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST'],
};

app.use(cors(corsOptions));
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: corsOptions,
});

const distPath = path.resolve(__dirname, '..', 'dist');
app.use(express.static(distPath));

const roomUsers = new Map();

function getRoomUsers(room) {
  if (!roomUsers.has(room)) roomUsers.set(room, new Map());
  return roomUsers.get(room);
}

function getUserList(room) {
  return Array.from(getRoomUsers(room).values());
}

io.on('connection', (socket) => {
  let currentRoom = null;
  let currentUser = null;

  socket.on('join_room', ({ room, user }) => {
    if (!room || !user) return;

    if (currentRoom && currentRoom !== room) {
      socket.leave(currentRoom);
      getRoomUsers(currentRoom).delete(socket.id);
      io.to(currentRoom).emit('room_users', getUserList(currentRoom));
    }

    currentRoom = room;
    currentUser = user;

    socket.join(room);
    getRoomUsers(room).set(socket.id, user);

    io.to(room).emit('room_users', getUserList(room));
  });

  socket.on('send_message', ({ room, user, message, file }) => {
    if (!room || !user || typeof message !== 'string') return;
    if (!message.trim() && !file) return;

    const payload = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      username: user.username,
      avatarColor: user.avatarColor,
      ...(user.avatarPersonaId ? { avatarPersonaId: user.avatarPersonaId } : {}),
      room,
      message: message.trim(),
      created_at: new Date().toISOString(),
      ...(file && typeof file === 'object' ? { file } : {}),
    };

    io.to(room).emit('message', payload);
  });

  socket.on('typing_start', ({ room, user }) => {
    if (!room || !user) return;
    socket.to(room).emit('typing_start', { user });
  });

  socket.on('typing_stop', ({ room, user }) => {
    if (!room || !user) return;
    socket.to(room).emit('typing_stop', { user });
  });

  socket.on('leave_room', ({ room }) => {
    if (!room) return;
    socket.leave(room);
    getRoomUsers(room).delete(socket.id);
    io.to(room).emit('room_users', getUserList(room));
  });

  socket.on('disconnect', () => {
    if (currentRoom) {
      getRoomUsers(currentRoom).delete(socket.id);
      io.to(currentRoom).emit('room_users', getUserList(currentRoom));
      if (currentUser) {
        io.to(currentRoom).emit('typing_stop', { user: currentUser });
      }
    }
  });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/socket.io')) {
    next();
    return;
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
