// const express = require('express');
import express from 'express';


 import { PORT } from './config/env.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send({ body: 'Subscription Tracker API is running' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


export default app;
