const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // connects review to User
      required: true,
    },
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie", // connects review to Movie
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5, // rating between 1–5
    },
    comment: {
      type: String,
      trim: true, // removes extra spaces
    },
  },
  { timestamps: true } // auto adds createdAt, updatedAt
);

module.exports = mongoose.model("Review", reviewSchema);
