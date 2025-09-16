import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 0, comment: "" });

  // Fetch movie details and reviews
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/movies/${id}`);
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/reviews/movie/${id}`);
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchMovie();
    fetchReviews();
  }, [id]);

  // Handle review submission
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ movieId: id, ...newReview }),
      });
      const data = await res.json();
      setReviews((prev) => [...prev, data]); // Update UI instantly
      setNewReview({ rating: 0, comment: "" });
    } catch (err) {
      console.error(err);
    }
  };

  // Add to Watchlist
  const addToWatchlist = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/watchlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ movieId: movie._id }),
      });
      const data = await res.json();
      alert(data.message || "Added to watchlist!");
    } catch (err) {
      console.error(err);
    }
  };

  if (!movie) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      {/* Movie Details */}
      <h1>{movie.title}</h1>
      <img
        src={movie.posterUrl}
        alt={movie.title}
        style={{
          width: "100%",
          maxWidth: "400px",
          height: "auto",
          borderRadius: "10px",
        }}
      />
      <p><strong>Genre:</strong> {movie.genre.join(", ")}</p>
      <p><strong>Release Year:</strong> {movie.releaseYear}</p>
      <p><strong>Director:</strong> {movie.director}</p>
      <p><strong>Cast:</strong> {movie.cast.join(", ")}</p>
      <p><strong>Synopsis:</strong> {movie.synopsis}</p>
      <p><strong>Average Rating:</strong> ⭐ {movie.averageRating.toFixed(1)}</p>

      {/* Add to Watchlist */}
      <button
        onClick={addToWatchlist}
        style={{
          marginTop: "15px",
          padding: "10px 16px",
          background: "#007BFF",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        ➕ Add to Watchlist
      </button>

      {/* Reviews Section */}
      <div style={{ marginTop: "40px" }}>
        <h2>Reviews</h2>
        {reviews.length > 0 ? (
          reviews.map((rev) => (
            <div
              key={rev._id}
              style={{
                borderBottom: "1px solid #ddd",
                padding: "10px 0",
              }}
            >
              <p><strong>Rating:</strong> ⭐ {rev.rating}</p>
              <p>{rev.comment}</p>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}

        {/* Add Review Form */}
        <form
          onSubmit={handleReviewSubmit}
          style={{
            marginTop: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <input
            type="number"
            min="1"
            max="5"
            placeholder="Rating (1-5)"
            value={newReview.rating}
            onChange={(e) =>
              setNewReview({ ...newReview, rating: e.target.value })
            }
            required
          />
          <textarea
            placeholder="Write your review..."
            value={newReview.comment}
            onChange={(e) =>
              setNewReview({ ...newReview, comment: e.target.value })
            }
            required
          />
          <button
            type="submit"
            style={{
              padding: "8px",
              cursor: "pointer",
              background: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};

export default MovieDetails;
