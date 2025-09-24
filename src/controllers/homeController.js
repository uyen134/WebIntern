import db from "../models/index.js";

let getHomePage = async (req, res) => {
    try {
        let data = await db.User.findAll();
        return res.render("homepage.ejs");
    } catch (e) {
        console.log(e);
    }

}

// Object: {
//     key: '',
//     value: ''
// }

// module.exports = {
//     getHomePage: getHomePage,
// }

//export { getHomePage }; // Cách này dùng khi import bằng import { getHomePage } from '...' và gọi bằng getHomePage()
export default { getHomePage };// Cách này dùng khi import bằng import homeController from '...' và gọi bằng homeController.getHomePage