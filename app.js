import express from 'express';

import { PORT } from './config/env.js';
// Import the database connection 
import connectToDatabase from './database/mongodb.js';
// Import routes
import userRouter from './routes/user.routes.js';
import authRouter from './routes/auth.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';

const app = express();

// Middleware
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);

app.use(express.json());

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
