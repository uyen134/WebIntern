import { Sequelize } from 'sequelize';

//Khởi tạo kết nối đến cơ sở dữ liệu
const sequelize = new Sequelize('visitor_management', 'postgres', '1342003', {
    host: 'localhost',
    dialect: 'postgres'
});

let connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

export default connectDB;