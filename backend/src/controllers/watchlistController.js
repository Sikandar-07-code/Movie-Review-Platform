const User = require("../models/User");

// Get user's watchlist
const getWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate("watchlist");
    res.json(user.watchlist);
  } catch (error) {
    res.status(500).json({ message: "Error fetching watchlist", error: error.message });
  }
};

// Add movie to watchlist
const addToWatchlist = async (req, res) => {
  try {
    const { movieId } = req.body;
    const user = await User.findById(req.params.userId);

    if (user.watchlist.includes(movieId)) {
      return res.status(400).json({ message: "Movie already in watchlist" });
    }

    user.watchlist.push(movieId);
    await user.save();

    res.json(user.watchlist);
  } catch (error) {
    res.status(500).json({ message: "Error adding to watchlist", error: error.message });
  }
};

// Remove movie from watchlist
const removeFromWatchlist = async (req, res) => {
  try {
    const { userId, movieId } = req.params;
    const user = await User.findById(userId);

    user.watchlist = user.watchlist.filter(id => id.toString() !== movieId);
    await user.save();

    res.json(user.watchlist);
  } catch (error) {
    res.status(500).json({ message: "Error removing from watchlist", error: error.message });
  }
};

module.exports = { getWatchlist, addToWatchlist, removeFromWatchlist };
