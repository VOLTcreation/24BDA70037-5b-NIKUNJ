import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      // No need for useNewUrlParser or useUnifiedTopology
      tls: true,
      tlsAllowInvalidCertificates: false, // optional, only if needed
    });
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("Full Error:", error);
    process.exit(1);
  }
};

export default connectDB;