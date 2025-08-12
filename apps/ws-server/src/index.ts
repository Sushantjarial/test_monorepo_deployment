import { WebSocketServer } from "ws";
import { prisma } from "@repo/db/client";
const wss = new WebSocketServer({
  port: 9080,
});

wss.on("connection", (socket) => {
  console.log("New client connected");

  socket.send("Welcome to the WebSocket server!");

  socket.on("message", async (message) => {
    await prisma.user.create({
      data: {
        name: Math.random().toString(),
        email: Math.random().toString() + "@example.com",
        address: Math.random().toString(),
      },
    });
  });
});
