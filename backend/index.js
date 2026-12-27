import express from 'express';
import mongoose from'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

import bookRoute from "./route/bookroute.js"
import userRoute from "./route/userroute.js"
// Middleware
const app = express();

app.use(cors()); //enable cors for all requests

app.use(express.json()); //middleware to parse json body 

dotenv.config();


// Routes
const port=process.env.PORT ||4004;
const URI=process.env.MONGODB_URI;

//define routes
app.use("/book", bookRoute)
app.use("/user", userRoute)

// Start accepting requests only after the database connection succeeds.
try {
    if (!URI) {
        throw new Error('MONGODB_URI is missing from backend/.env');
    }

    await mongoose.connect(URI);
    console.log('Connected to MongoDB');

    app.listen(port, () => {
        console.log(`express app run in port ${port}`);
    });
} catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exitCode = 1;
}


