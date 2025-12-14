
const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();
const app = express();

// DB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api', require('./routes/authRoutes'));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
