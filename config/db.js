const mongoose = require("mongoose");

const connectDB = async () => { // database connect
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("DB ERROR ", error.message);
  }
};

module.exports = connectDB;