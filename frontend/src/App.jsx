import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Movies from "./pages/Movies.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";
import Watchlist from "./pages/Watchlist";
import Signup from "./pages/Signup.jsx"; 
import Login from "./pages/Login.jsx";
import Profile from "./pages/Profile.jsx"; 

const Home = () => (
  <div
    style={{
      position: "absolute",
      top: "80px", // adjust for navbar height
      left: "50%",
      transform: "translateX(-50%)",
      textAlign: "center",
      width: "100%",
    }}
  >
    <h1>Welcome to My Movie Review Platform</h1>
    <p style={{ fontSize: "26px", color: "#555", marginTop: "50px" }}>
      Browse movies, read reviews, and rate your favorites!
    </p>
  </div>
);



const App = () => {
  return (
    <Router>
      <Navbar />
      <div style={{ paddingTop: "80px" }}> {/* padding so content is below navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
