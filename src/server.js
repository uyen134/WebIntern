// Dùng để chạy server
import express from "express";
import bodyParser from "body-parser"; // Dùng để parse dữ liệu từ client gửi lên
import viewEngine from "./config/viewEngine.js";
import initWebRoute from "./route/web.js";
import connectDB from "./config/connectDB.js";
// import db from "./models/index.js";

import 'dotenv/config.js'; // Sử dụng biến môi trường trong file .env
// require('dotenv').config(); // Cách này dùng khi không có "type": "module" trong package.json

let app = express(); // Khởi tạo ứng dụng express

//config app

app.use(bodyParser.json()); // đọc dữ liệu dạng json từ client gửi lên
app.use(bodyParser.urlencoded({ extended: true })); // đọc dữ liệu từ form gửi lên

viewEngine(app);
initWebRoute(app);

connectDB(); // Kết nối đến database

let port = process.env.PORT || 6969; // nếu có port trong env thì lấy port đó, không thì lấy 6969 làm cổng để chạy server
app.listen(port, () => {
    console.log("Backend Nodejs is running on the port: " + port);
})