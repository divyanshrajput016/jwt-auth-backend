const express = require("express")
const connectDB = require("./src/config/db") 
const authRoutes = require("./src/routes/authRoutes")
const cookieParser = require("cookie-parser") 
const postRoutes = require("./src/routes/postRoutes")


const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.use("/api/auth", postRoutes)

connectDB();

module.exports = app