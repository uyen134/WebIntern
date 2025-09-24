import express from "express";
import homeController from "../controllers/homeController.js";

let router = express.Router(); // Tạo ra 1 router (tạo 1 đường link)

let initWebRoute = (app) => {

    router.get("/", homeController.getHomePage); // Khi người dùng vào đường dẫn / thì sẽ chạy hàm getHomePage trong homeController.js

    return app.use("/", router);
}

export default initWebRoute;