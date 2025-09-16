const express = require("express");
const router = express.Router();
const { getWatchlist, addToWatchlist, removeFromWatchlist } = require("../controllers/watchlistController");

// Get user's watchlist
router.get("/:userId", getWatchlist);

// Add movie to watchlist
router.post("/:userId", addToWatchlist);

// Remove movie from watchlist
router.delete("/:userId/:movieId", removeFromWatchlist);

module.exports = router;
