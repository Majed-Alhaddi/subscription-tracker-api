import express from 'express';
import cookieParser from 'cookie-parser';

import { PORT } from './config/env.js';

import connectToDatabase from './database/mongodb.js';
import userRouter from './routes/user.routes.js';
import authRouter from './routes/auth.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';
import errorMiddleware from './middlewares/error.middleware.js';

const app = express();

// Middleware to parse JSON and URL-encoded requests
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);

// Error handling middleware
app.use(errorMiddleware)


app.get('/', (req, res) => {
    res.send({ body: 'Subscription Tracker API is running' });
});

// Start the server
app.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${PORT}`);

    // Connect to the database when the server starts
    await connectToDatabase();
});


export default app;
