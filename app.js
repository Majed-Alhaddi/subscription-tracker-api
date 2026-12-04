import express from 'express';
import cookieParser from 'cookie-parser';

import { PORT } from './config/env.js';

import connectToDatabase from './database/mongodb.js';
import userRouter from './routes/user.routes.js';
import authRouter from './routes/auth.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';
import errorMiddleware from './middlewares/error.middleware.js';
import arcjestMiddleware from './middlewares/arcjest.middleware.js';
import workflowRouter from './routes/workflow.routes.js';

const app = express();

// Middleware
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: false })); // Parse URL-encoded bodies
app.use(cookieParser()); // Parse cookies for incoming requests

app.use('/api/v1/workflows', workflowRouter);
app.use(arcjestMiddleware); // Apply Arcjest middleware to all routes

// Routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);



app.get('/', (req, res) => {
    res.send({ body: 'Subscription Tracker API is running' });
});

app.use(errorMiddleware); // Apply error handling middleware

// Start the server
app.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${PORT}`);

    // Connect to the database when the server starts
    await connectToDatabase();
});


export default app;
