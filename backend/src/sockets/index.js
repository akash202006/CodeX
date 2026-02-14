function setupSockets(io) {
  io.on('connection', (socket) => {
    socket.on('join', (userId) => {
      socket.join(String(userId));
    });

    socket.on('tracking:update', ({ bookingId, customerId, workerId, location }) => {
      io.to(String(customerId)).emit('tracking:update', { bookingId, workerId, location });
    });

    socket.on('chat:message', ({ bookingId, toUserId, message, fromUserId }) => {
      io.to(String(toUserId)).emit('chat:message', { bookingId, message, fromUserId, sentAt: new Date().toISOString() });
    });
  });
}

module.exports = { setupSockets };
