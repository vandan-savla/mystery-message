import mongoose from "mongoose";
import { initializeBloomFilter } from "./bloomFilter";
import { UserModel } from "@/model/User";

type ConnectionObject = {
    isConnected?: number;
}

const connection: ConnectionObject = {};

async function dbConnect(): Promise<void> {
    if (connection.isConnected) {
        console.log("Already connected to database");
        return;
    }
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || "");
        connection.isConnected = conn.connections[0].readyState;
        console.log("Connected to database");

        const usernames = (await UserModel.find({ isVerified: true }, 'username')).map(u => u.username);
        initializeBloomFilter(usernames);
    } catch (error) {
        console.error("Error connecting to database:", error);
        process.exit(1);
    }
}

export default dbConnect;