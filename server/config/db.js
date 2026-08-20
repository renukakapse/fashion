import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  try {
    const MONGO_URL = await mongoose.connect(process.env.MONGO_URI);

    console.log(
      `MongoDB Connected: ${MONGO_URL.connection.host}`
    );
  } catch (error) {
    console.error("MongoDB Error:", error.message);
    process.exit(1);
  }
};