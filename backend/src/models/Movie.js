const mongoose = require('mongoose');


// Define Movie Schema
const movieSchema = new mongoose.Schema({
title: { type: String, required: true },
genre: [{ type: String, required: true }],
releaseYear: { type: Number, required: true },
director: { type: String },
cast: [{ type: String }],
synopsis: { type: String },
posterUrl: { type: String },
averageRating: { type: Number, default: 0 }
}, { timestamps: true });


// Create Movie Model
const Movie = mongoose.model('Movie', movieSchema);


module.exports = Movie;