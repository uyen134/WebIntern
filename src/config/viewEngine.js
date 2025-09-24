import express from "express";

let configViewEngine = (app) => {
    app.use(express.static("./src/public")); // Cấu hình đường dẫn tĩnh
    app.set("view engine", "ejs"); // Cấu hình sử dụng ejs
    app.set("views", "./src/views"); // Cấu hình đường dẫn của các file ejs
}

export default configViewEngine;