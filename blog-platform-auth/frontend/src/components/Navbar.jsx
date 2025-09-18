// frontend/src/components/Navbar.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import "./Navbar.scss";

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">📝 Blogify</h2>
        <ul className="nav-links">
          <li><a href="/dashboard">Dashboard</a></li>
          <li><a href="/explore">Explore</a></li>
          <li><a href="/profile">Profile</a></li>
        </ul>
      </div>

      <div className="navbar-right">
        {user ? (
          <>
            <span className="user-badge">{user.name}</span>
            <button
              className="btn-logout"
              onClick={() => dispatch(logout())}
            >
              Logout
            </button>
          </>
        ) : (
          <a className="btn-login" href="/login">Login</a>
        )}
      </div>
    </nav>
  );
}
