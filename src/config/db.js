const mongoose = require("mongoose")

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connected TO DATABASE");
    } catch(error) {
        console.error('Database Connection Error',error);
    }
}

module.exports = connectDB