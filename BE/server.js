import express from "express";
import { connectDB } from "./config/db.js";
import { userRouter } from "./routes/userRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { appointmentRouter } from "./routes/appointmentRoute.js";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();

const server = createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(express.static("public"));

// Routes
app.use("/api/user", userRouter);

app.use("/api/appointment", appointmentRouter);

// Socket Connection
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT;

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
  });
});
