import {io} from 'socket.io-client';

const socket = io('http://Localhost:5000', {
  transports: ['websocket'],
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
  timeout: 20000
});

export default socket;