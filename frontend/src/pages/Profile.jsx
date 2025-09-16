import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [reviews, setReviews] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    // Fetch user profile
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    // Fetch watchlist
    const fetchWatchlist = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/watchlist", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setWatchlist(data);
      } catch (err) {
        console.error("Error fetching watchlist:", err);
      }
    };

    // Fetch reviews
    const fetchReviews = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/reviews/user", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        console.error("Error fetching reviews:", err);
      }
    };

    fetchProfile();
    fetchWatchlist();
    fetchReviews();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return <p style={{ textAlign: "center" }}>Loading profile...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h1>👤 Profile</h1>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>

      <button
        onClick={handleLogout}
        style={{ padding: "10px", margin: "10px 0", cursor: "pointer" }}
      >
        🚪 Logout
      </button>

      <hr />

      <h2>📌 Watchlist</h2>
      {watchlist.length > 0 ? (
        <ul>
          {watchlist.map((movie) => (
            <li key={movie._id}>{movie.title}</li>
          ))}
        </ul>
      ) : (
        <p>No movies in watchlist.</p>
      )}

      <hr />

      <h2>📝 Your Reviews</h2>
      {reviews.length > 0 ? (
        reviews.map((rev) => (
          <div key={rev._id} style={{ marginBottom: "15px" }}>
            <p><strong>{rev.movieTitle}</strong> - ⭐ {rev.rating}</p>
            <p>{rev.comment}</p>
          </div>
        ))
      ) : (
        <p>No reviews yet.</p>
      )}
    </div>
  );
};

export default Profile;
