const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Giới hạn domain frontend nếu cần
    methods: ["GET", "POST"],
  },
});

// Giữ trạng thái thí sinh theo phòng
const roomsCandidates = {}; // { roomId: [{ identifier, name, birth_date, score, status }] }

// Socket.IO connection
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Join room
  socket.on("joinRoom", (room) => {
    socket.join(room);
    console.log(`${socket.id} joined room ${room}`);
    // Gửi danh sách thí sinh hiện tại trong phòng cho client mới
    if (roomsCandidates[room]) {
      io.to(socket.id).emit("roomData", roomsCandidates[room]);
    }
  });
  //Start exam
  socket.on("startExam", (room) => {
    console.log(`Exam started in room ${room} by ${socket.id}`);
    io.to(room).emit("examStarted", { message: "The exam has started." });
  });
  // Leave room
  socket.on("leaveRoom", ({ room, identifier }) => {
    socket.leave(room);
    console.log(`${socket.id} left room ${room} with identifier ${identifier}`);

    // Xóa thí sinh khỏi danh sách phòng
    if (roomsCandidates[room] && identifier) {
      roomsCandidates[room] = roomsCandidates[room].filter(
        (c) => c.identifier !== identifier
      );

      // Broadcast cho các client còn lại trong phòng
      io.to(room).emit("candidate.left", identifier);
    }
  });

  // Candidate verified
  socket.on("candidateVerified", (data) => {
    const { room, ...candidate } = data;
    console.log(`2.Candidate verified in room ${room}:`, candidate);
    if (!roomsCandidates[room]) roomsCandidates[room] = [];

    const index = roomsCandidates[room].findIndex(
      (c) => c.identifier === candidate.identifier
    );
    if (index !== -1) {
      roomsCandidates[room][index] = {
        ...roomsCandidates[room][index],
        ...candidate,
        status: "verified",
      };
    } else {
      roomsCandidates[room].push({ ...candidate, status: "verified" });
    }

    // Broadcast cho tất cả client trong room
    io.to(room).emit("candidate.verified", candidate);
  });

  // Client disconnect
  socket.on("disconnecting", () => {
    console.log("Client disconnecting:", socket.id);
    // Tùy chọn: cập nhật trạng thái thí sinh rời phòng nếu client gửi identifier
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// HTTP endpoint để Laravel gọi
app.post("/broadcast", (req, res) => {
  const { event, data, room } = req.body;
  console.log(`1.Broadcasting event: ${event} to room: ${room || "all"}`);
  if (room) {
    io.to(room).emit(event, data);
  } else {
    io.emit(event, data);
  }
  res.send({ status: "ok" });
});

app.post("/start-exam", (req, res) => {
  const { event, data, room } = req.body;
  console.log(`Starting exam: ${event} to room: ${room || "all"}`,data);
  if (room) {
    io.to(room).emit(event, {
      candidate:roomsCandidates[room] || [],
      time: data.time,
    });
  } else {
    io.emit(event, data);
  }
  res.send({ status: "ok" });
});

app.post("/finnal-exam", (req, res) => {
  const { event, data, room } = req.body;
  console.log(`Starting exam: ${event} to room: ${room || "all"}`,data);
  if (room) {
    io.to(room).emit(event, {
      roomId:room,
      time: data.time,
    });
  } else {
    io.emit(event, data);
  }
  res.send({ status: "ok" });
});
app.post("/score", (req, res) => {
  const { event, data, room } = req.body;
  console.log(`Score: ${event} to room: ${room || "all"}`,data);
  if (room) {
    io.to(room).emit(event, {
      candidateId: data.candidateId,
      score: data.score,
    });
  } else {
    io.emit(event, data);
  }
  res.send({ status: "ok" });
});
server.listen(3001, () => {
  console.log("Socket.IO server running on port 3001");
});