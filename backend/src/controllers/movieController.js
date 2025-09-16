const Movie = require('../models/Movie');

// @desc Get all movies
// @route GET /api/movies
exports.getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc Get single movie
// @route GET /api/movies/:id
exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc Add a new movie
// @route POST /api/movies
// @access Admin
exports.createMovie = async (req, res) => {
  try {
    const { title, genre, releaseYear, director, cast, synopsis, posterUrl } = req.body;

    // create new movie
    const movie = new Movie({
      title,
      genre,
      releaseYear,
      director,
      cast,
      synopsis,
      posterUrl
    });

    await movie.save();
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};


// @desc Get movies with search & filter
// @route GET /api/movies/search
exports.searchMovies = async (req, res) => {
  try {
    const { title, genre, year, minRating } = req.query;

    // Build query object
    let query = {};

    if (title) {
      query.title = { $regex: title, $options: "i" }; // case-insensitive
    }
    if (genre) {
      query.genre = { $in: [genre] };
    }
    if (year) {
      query.releaseYear = Number(year);
    }
    if (minRating) {
      query.averageRating = { $gte: Number(minRating) };
    }

    const movies = await Movie.find(query);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: "Error searching movies", error: err.message });
  }
};
