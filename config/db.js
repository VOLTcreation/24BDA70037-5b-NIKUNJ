// config/db.js
import mongoose from "mongoose";

let isConnected = false; // track MongoDB connection across serverless invocations

const connectDB = async () => {
  if (isConnected) return; // already connected, skip

  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      // no need for useNewUrlParser or useUnifiedTopology in Mongoose 6+
    });

    isConnected = true;
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("Full Error:", error);
    process.exit(1); // exit if connection fails
  }
};

export default connectDB;