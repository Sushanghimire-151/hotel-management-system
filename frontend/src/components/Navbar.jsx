import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand fw-bold" to="/">🏨 Grand Hotel</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          <li className="nav-item"><Link className="nav-link" to="/">Rooms</Link></li>
          {user && !isAdmin && (
            <>
              <li className="nav-item"><Link className="nav-link" to="/my-bookings">My Bookings</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/wishlist">Wishlist</Link></li>
            </>
          )}
          {isAdmin && (
            <>
              <li className="nav-item"><Link className="nav-link" to="/admin/dashboard">Dashboard</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/admin/rooms">Manage Rooms</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/admin/bookings">All Bookings</Link></li>
            </>
          )}
        </ul>
        <ul className="navbar-nav ms-auto">
          {user ? (
            <>
              <li className="nav-item"><span className="nav-link text-light">Hi, {user.fullName}</span></li>
              <li className="nav-item">
                <button className="btn btn-outline-light btn-sm mt-1" onClick={handleLogout}>Logout</button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
