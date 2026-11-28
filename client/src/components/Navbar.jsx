
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  CarFront,
  LayoutDashboard,
  LogOut,
  MapPin
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">

      {/* Brand */}
      <Link to="/" className="brand">
        <span className="brand-icon">
          <CarFront size={22} />
        </span>
        ParkWise
      </Link>

      {/* Navigation Links */}
      <nav>
        <NavLink to="/find">
          <MapPin size={16} />
          Find parking
        </NavLink>

        {/* Only normal users can see My Bookings */}
        {user && user.role !== 'admin' && (
          <NavLink to="/bookings">
            My bookings
          </NavLink>
        )}

        {/* Only admin can see Admin Dashboard */}
        {user?.role === 'admin' && (
          <NavLink to="/admin">
            <LayoutDashboard size={16} />
            Admin Dashboard
          </NavLink>
        )}
      </nav>

      {/* User Actions */}
      <div className="nav-actions">
        {user ? (
          <>
            <span className="welcome">
              Hi, {user.name.split(' ')[0]}
            </span>

            <button
              className="btn btn-light btn-small"
              onClick={handleLogout}
            >
              <LogOut size={15} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              className="btn btn-light btn-small"
              to="/login"
            >
              Log in
            </Link>

            <Link
              className="btn btn-primary btn-small"
              to="/register"
            >
              Sign up
            </Link>
          </>
        )}
      </div>

    </header>
  );
}
