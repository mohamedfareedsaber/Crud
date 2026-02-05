let io;

const initSocket = (server, options = {}) => {
  const { Server } = require('socket.io');
  io = new Server(server, options);
  io.on('connection', (socket) => {
    socket.on('join-router', (routerId) => socket.join(`router:${routerId}`));
  });
  return io;
};

const getIO = () => io;

module.exports = { initSocket, getIO };
