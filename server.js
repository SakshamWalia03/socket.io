import "dotenv/config";
import { createServer } from "http";
import { Server } from "socket.io";
import app from "./src/app.js";

const port = process.env.PORT || 3000;

const httpServer = createServer(app);
const io = new Server(httpServer, {
  // option
});

io.on("connection", (socket) => {
  console.log("new connection created");
  socket.on("message", (msg) => {
    console.log("user fired message event");
    io.emit("abc");
  });
});

// socket.emit()
// socket.broadcast().emit()
// io.emit()

httpServer.listen(3000, () => {
  console.log(`Server running in port 3000`);
});
