require('dotenv').config();
const express = require('express');
const cors = require('cors'); // move up
const app = express();
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const movieRoutes = require('./routes/movieRoutes');
const reviewRoutes = require("./routes/reviewRoutes");
const watchlistRoutes = require("./routes/watchlistRoutes");

// connect DB
connectDB(process.env.MONGO_URI);

// middleware
app.use(express.json());

// CORS middleware MUST come before routes
app.use(cors());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/watchlist", watchlistRoutes);

// test route
app.get('/', (req, res) => {
    res.send('API is running...');
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
