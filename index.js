require("dotenv").config();
const express = require("express");
const dns = require("dns");
const connectDb = require("./config/database.js");
const cookieParser = require("cookie-parser");
const userRouter = require("./Routes/userRouter.js");
const authRouter = require("./Routes/authRouter.js");
const studentRouter = require("./Routes/studentRoutes.js");



const server = express();
server.use(express.json());
server.use(cookieParser());

server.use("/api/user", userRouter);
server.use("/api/auth", authRouter);
server.use("/api/student", studentRouter);


// Configure DNS servers to use Google's public DNS
dns.setServers(['8.8.8.8', '8.8.4.4']);
connectDb();


const port = process.env.PORT;
server.listen(port, () => {
    console.log("My Server is Runing on Port", port);
});
