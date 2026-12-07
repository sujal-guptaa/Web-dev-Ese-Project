import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("DB CONNECTED");
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
};