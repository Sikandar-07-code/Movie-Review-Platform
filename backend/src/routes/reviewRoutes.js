const express = require("express");
const { createReview, getReviewsForMovie } = require("../controllers/reviewController");

const router = express.Router();

// POST: Create a new review
router.post("/", createReview);

// GET: Get all reviews for a movie
router.get("/:movieId", getReviewsForMovie);

module.exports = router;
