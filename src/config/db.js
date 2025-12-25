import mongoose from "mongoose";
import config from "./config.js";

async function connectDB() {
  try {
    const dbconnect = await mongoose.connect(config.mongodbUrl);
    console.log(`Connected to database: ${dbconnect.connection.host}`);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

export default connectDB;
