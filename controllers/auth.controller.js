import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

import User from "../models/user.model.js"
import RevokedToken from "../models/revoked-token.model.js"
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env.js"

// Sign up 
export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const { name, email, password } = req.body;

        // check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            const error = new Error("User already exists");
            error.status = 409;
            throw error;
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create a new user
        const newUsers = await User.create([{
            name,
            email,
            password: hashedPassword
        }], { session }
        );

        const user = newUsers[0].toObject();
        delete user.password;

        const token = jwt.sign(
            { userId: newUsers[0]._id, },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN },
        );


        await session.commitTransaction();
        session.endSession();

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
                token,
                user,
                // user: {
                //     id: newUsers[0]._id,
                //     name: newUsers[0].name,
                //     email: newUsers[0].email,
                // }
            }
        });




    } catch (error) {
        // If an error occurred, abort the transaction and end the session
        await session.abortTransaction();
        await session.endSession();
        next(error);
    }
}


// Sign in 
export const signIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            const error = new Error("User not found");
            error.status = 404;
            throw error;
        }

        // Check if password is correct
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            const error = new Error("Invalid credentials");
            error.status = 401;
            throw error;
        }

        const token = jwt.sign(
            { userId: user._id, },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN },
        );

        const userData = user.toObject();
        delete userData.password;

        res.status(200).json({
            success: true,
            message: "User signed in successfully",
            data: {
                token,
                user: userData,
            }
        });
    } catch (error) {
        next(error);
    }
}


// Sign out
export const signOut = async (req, res, next) => {
    try {
        await RevokedToken.create({
            tokenHash: req.authToken.hash,
            expiresAt: req.authToken.expiresAt,
        });

        res.status(200).json({
            success: true,
            message: "User signed out successfully",
        });
    } catch (error) {
        next(error);
    }
}