const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Database connected Successfully");
    } catch (error) {
        console.log("Database connection ERROR", error.message);
    }
};

module.exports = connectDb;