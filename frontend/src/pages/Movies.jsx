import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/movies");
        const data = await res.json();
        setMovies(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMovies();
  }, []);

  const filteredMovies = movies
    .filter((movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((movie) =>
      genreFilter ? movie.genre.includes(genreFilter) : true
    )
    .filter((movie) =>
      yearFilter ? movie.releaseYear === Number(yearFilter) : true
    )
    .filter((movie) =>
      ratingFilter ? movie.averageRating >= Number(ratingFilter) : true
    );

  return (
    <div style={{ padding: "20px", marginTop: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>All Movies</h1>

      {/* Search Box */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", width: "250px", marginRight: "10px" }}
        />

        {/* Genre Filter */}
        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
          style={{ marginRight: "10px", padding: "6px" }}
        >
          <option value="">All Genres</option>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
          <option value="Drama">Drama</option>
          <option value="Thriller">Thriller</option>
          <option value="Sci-Fi">Sci-Fi</option>
        </select>

        {/* Year Filter */}
        <select
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          style={{ marginRight: "10px", padding: "6px" }}
        >
          <option value="">All Years</option>
          {movies
            .map((m) => m.releaseYear)
            .filter((v, i, a) => a.indexOf(v) === i) // unique years
            .sort((a, b) => b - a)
            .map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
        </select>

        {/* Rating Filter */}
        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          style={{ padding: "6px" }}
        >
          <option value="">All Ratings</option>
          <option value="1">1+ ⭐</option>
          <option value="2">2+ ⭐</option>
          <option value="3">3+ ⭐</option>
          <option value="4">4+ ⭐</option>
          <option value="5">5 ⭐</option>
        </select>
      </div>

      {/* Movies Grid */}
      {filteredMovies.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredMovies.map((movie) => (
            <div
              key={movie._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "10px",
                textAlign: "center",
              }}
            >
              <Link to={`/movies/${movie._id}`} style={{ textDecoration: "none", color: "black" }}>
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  style={{
                    width: "100%",
                    height: "300px",
                    objectFit: "cover",
                    borderRadius: "6px",
                  }}
                />
                <h3 style={{ marginTop: "10px" }}>{movie.title}</h3>
                <p>⭐ {movie.averageRating.toFixed(1)}</p>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center" }}>No movies found.</p>
      )}
    </div>
  );
};

export default Movies;
