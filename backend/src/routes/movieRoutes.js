const express = require("express");
const router = express.Router();
const { getMovies, getMovieById, createMovie, searchMovies } = require("../controllers/movieController");

router.get("/", getMovies);
router.get("/:id", getMovieById);
router.post("/", createMovie);
router.get("/search", searchMovies);

module.exports = router;


