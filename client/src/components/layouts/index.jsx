import React from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const Header = ({ navOpen, setNavOpen }) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-500">
          📚 BookItNow
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => setNavOpen(!navOpen)}
          className="md:hidden text-gray-700 text-2xl"
        >
          {navOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center">
          <Link to="/" className="text-gray-700 hover:text-blue-500">
            Home
          </Link>
          <Link to="/services" className="text-gray-700 hover:text-blue-500">
            Services
          </Link>

          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-gray-700 hover:text-blue-500">
                  Admin Panel
                </Link>
              )}
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-500">
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>

      {/* Mobile Navigation */}
      {navOpen && (
        <nav className="md:hidden bg-gray-50 p-4 flex flex-col gap-3 border-t">
          <Link to="/" className="text-gray-700 hover:text-blue-500">
            Home
          </Link>
          <Link to="/services" className="text-gray-700 hover:text-blue-500">
            Services
          </Link>

          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-gray-700 hover:text-blue-500">
                  Admin Panel
                </Link>
              )}
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-500">
                Dashboard
              </Link>
              <button
                onClick={() => {
                  logout();
                  setNavOpen(false);
                }}
                className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12 py-8">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <p>&copy; 2024 BookItNow - ZenFlow Studio. All rights reserved.</p>
        <p className="text-sm text-gray-400 mt-2">Making wellness accessible to everyone.</p>
      </div>
    </footer>
  );
};
