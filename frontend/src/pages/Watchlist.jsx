import React, { useEffect, useState } from "react";

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/watchlist");
        const data = await res.json();
        setWatchlist(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchWatchlist();
  }, []);

  const removeFromWatchlist = async (movieId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/watchlist/${movieId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      alert(data.message || "Removed from watchlist!");
      // update UI instantly
      setWatchlist((prev) => prev.filter((movie) => movie._id !== movieId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px", marginTop: "40px", textAlign: "center" }}>
      <h1>🎬 My Watchlist</h1>
      {watchlist.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {watchlist.map((movie) => (
            <li
              key={movie._id}
              style={{
                margin: "20px 0",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                maxWidth: "400px",
                marginInline: "auto",
              }}
            >
              <h2>{movie.title}</h2>
              <img
                src={movie.posterUrl}
                alt={movie.title}
                style={{
                  width: "150px",
                  height: "220px",
                  borderRadius: "5px",
                  objectFit: "cover",
                }}
              />
              <br />
              <button
                onClick={() => removeFromWatchlist(movie._id)}
                style={{
                  marginTop: "10px",
                  padding: "8px 12px",
                  cursor: "pointer",
                  background: "#e63946",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                }}
              >
                ❌ Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No movies in your watchlist yet.</p>
      )}
    </div>
  );
};

export default Watchlist;
