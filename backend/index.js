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

// connect to db
try {
    mongoose.connect(URI)
    console.log('Connected to MongoDB')
} catch (error) {
    console.error(error)
    
};
//define routes
app.use("/book", bookRoute)
app.use("/user", userRoute)


app.listen(port,()=>{
    console.log(`express app run in port ${port}`)
});


