import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const token = localStorage.getItem("token"); // check if user is logged in

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "#1a1a1a",
        color: "#fff",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 1000,
        boxShadow: "0 2px 5px rgba(0,0,0,0.3)"
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "20px" }}>
        Movie Review Platform
      </div>
      <ul
        style={{
          display: "flex",
          listStyle: "none",
          margin: 0,
          padding: 0,
          gap: "20px",
        }}
      >
        <li>
          <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/movies" style={{ color: "#fff", textDecoration: "none" }}>
            Movies
          </Link>
        </li>
        <li>
          <Link to="/watchlist" style={{ color: "#fff", textDecoration: "none" }}>
            Watchlist
          </Link>
        </li>
        {token ? (
          <li>
            <Link to="/profile" style={{ color: "#fff", textDecoration: "none" }}>
              Profile
            </Link>
          </li>
        ) : (
          <>
            <li>
              <Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>
                Login
              </Link>
            </li>
            <li>
              <Link to="/signup" style={{ color: "#fff", textDecoration: "none" }}>
                Signup
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
