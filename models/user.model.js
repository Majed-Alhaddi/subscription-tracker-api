
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Please provide a name, name is required"],
            trim: true,
            minLength: [3, "Name must be at least 3 characters"],
            maxLength: [100, "Name cannot exceed 100 characters"],
        },
        email: {
            type: String,
            required: [true, "Please provide an email, email is required"],
            unique: true,
            trim: true,
            lowercase: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please provide a valid email",
            ],
        },
        password: {
            type: String,
            required: [true, "Please provide a password, password is required"],
            minLength: [6, "Password must be at least 6 characters"],
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

export default User;

// example { name: "Majed", email: "majed@gmail.com", password: "password123" }

