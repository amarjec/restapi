import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import connectDB from './config/db.js';
import customerRoutes from './routes/customerRoutes.js';

// Initialize the Express application
const app = express();

// Connect to MongoDB
connectDB();

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Mount the customer router to the specific API path
app.use('/api/customers', customerRoutes);

// Start the server
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server is running smoothly on port ${PORT}`);
});