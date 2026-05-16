// Entry point for GigFlow Pro Onboarding API
// Loads configuration, connects to MongoDB, and starts Express server.
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const providerRoutes = require('./routes/providerRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Parse JSON bodies
app.use(express.json());

// Routes
app.use('/providers', providerRoutes);

// 404 middleware (should be after all routes)
app.use(notFound);

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
