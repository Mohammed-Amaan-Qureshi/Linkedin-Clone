import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import authRouther from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";
import connectionRouter from "./routes/connection.route.js";
import http from "http";
import { Server } from "socket.io";
import notificationRouter from "./routes/notification.route.js";

dotenv.config();

let port = process.env.PORT || 5000;
let app = express();

const origin = ["http://localhost:5173" ,"http://localhost:5174"]

const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin,
    credentials: true,
  },
});

app.use(express.json()); // parsing data into json
app.use(cookieParser()); // parsing the cookie
app.use(
  cors({
    origin,
    credentials: true,
  })
);

app.use("/api/auth", authRouther);
app.use("/api/user", userRouter);
app.use("/api/post", postRouter);
app.use("/api/connection", connectionRouter);
app.use("/api/notification", notificationRouter);

export const userSocketMap = new Map() 

io.on("connection", (socket)=>{

    socket.on("register", (userId)=>{
        userSocketMap.set(userId, socket.id)
    })
    
    socket.on("disconnect", (socket)=>{
      // console.log(socket)
        console.log("user disconnected ")
    })
})

server.listen(port, () => {
  console.log(`Server is running on port ${port}, http://localhost:${port}`);
  connectDb();
});
