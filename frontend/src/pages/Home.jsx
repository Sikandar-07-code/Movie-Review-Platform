import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [movies, setMovies] = useState([]);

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

  // Simple logic: trending = top 5 highest rated
  const trendingMovies = [...movies]
    .sort((a, b) => b.averageRating - a.averageRating)
    .slice(0, 5);

  // Featured = first 5 movies (or you can pick manually)
  const featuredMovies = movies.slice(0, 5);

  return (
    <div style={{ paddingTop: "80px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "10px" }}>
        Welcome to Movie Review Platform
      </h1>
      <p style={{ textAlign: "center", color: "#555", marginBottom: "40px" }}>
        Browse movies, read reviews, and rate your favorites!
      </p>

      {/* Featured Movies */}
      <section style={{ marginBottom: "50px" }}>
        <h2>🎬 Featured Movies</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "20px",
          }}
        >
          {featuredMovies.map((movie) => (
            <Link
              key={movie._id}
              to={`/movies/${movie._id}`}
              style={{ textDecoration: "none", color: "black" }}
            >
              <img
                src={movie.posterUrl}
                alt={movie.title}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h4 style={{ textAlign: "center", marginTop: "5px" }}>
                {movie.title}
              </h4>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Movies */}
      <section>
        <h2>🔥 Trending Movies</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "20px",
          }}
        >
          {trendingMovies.map((movie) => (
            <Link
              key={movie._id}
              to={`/movies/${movie._id}`}
              style={{ textDecoration: "none", color: "black" }}
            >
              <img
                src={movie.posterUrl}
                alt={movie.title}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h4 style={{ textAlign: "center", marginTop: "5px" }}>
                {movie.title}
              </h4>
              <p style={{ textAlign: "center", color: "#777" }}>
                ⭐ {movie.averageRating.toFixed(1)}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
