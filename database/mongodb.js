import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../config/env.js";


// check if the DB_URI is defined
if (!DB_URI) {
    throw new Error("Please define the DB_URI environment variable inside .env.<development/production>.local");
}

// Connect to Database
const connectToDatabase = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log(`Connected to Database successfully in ${NODE_ENV} mode`);
    } catch (error) {
        console.error("Error connecting to database:", error);
        process.exit(1); // Exit the process with failure
    }
}

export default connectToDatabase;