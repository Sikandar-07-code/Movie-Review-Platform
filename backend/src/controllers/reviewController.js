const Review = require("../models/Review");
const Movie = require("../models/Movie");

const createReview = async (req, res) => {
  try {
    const { movieId, rating, comment } = req.body;
    const userId = req.user?._id || "64f1a2c45b789123456789ab"; // keep testing ID if needed

    // 1️⃣ Check if user already reviewed this movie
    const existingReview = await Review.findOne({ user: userId, movie: movieId });
    if (existingReview) {
      return res.status(400).json({ message: "You have already reviewed this movie" });
    }

    // 2️⃣ Create new review
    const review = await Review.create({
      user: userId,
      movie: movieId,
      rating,
      comment,
    });

    // 3️⃣ Update movie average rating
    const reviews = await Review.find({ movie: movieId });
    const avgRating =
      reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

    await Movie.findByIdAndUpdate(movieId, { averageRating: avgRating });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: "Error creating review", error: error.message });
  }
};


// ✅ Get all reviews for a movie
const getReviewsForMovie = async (req, res) => {
  try {
    const { movieId } = req.params;
    const reviews = await Review.find({ movie: movieId })
      .populate("user", "username email") // only show username & email
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Error fetching reviews", error: error.message });
  }
};

module.exports = { createReview, getReviewsForMovie };
