import { io, Socket } from "socket.io-client";

export const socket: Socket = io("http://127.0.0.1:3001", {
  transports: ["websocket"],
});

socket.on("connect", () => {
  console.log("Connected to Socket.IO server:", socket.id);
});
