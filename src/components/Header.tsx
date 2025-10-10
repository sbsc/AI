import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navigation, MapPin, Users, Car, LogIn, UserPlus } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/signin' || location.pathname === '/signup';

  return (
    <header className="bg-white shadow-lg border-b border-neutral-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg">
              <Navigation className="w-6 h-6 text-white" />
            </div>
            <div>
              <Link to="/" className="text-xl font-bold text-neutral-900 hover:text-primary-600 transition-colors">
                LiveTrack
              </Link>
              <p className="text-xs text-neutral-500 hidden sm:block">Vehicle Tracking System</p>
            </div>
          </div>

          {/* Navigation Links - Hidden on auth pages */}
          {!isAuthPage && (
            <nav className="hidden md:flex items-center space-x-8">
              <Link 
                to="/" 
                className="text-neutral-700 hover:text-primary-600 font-medium transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/features" 
                className="text-neutral-700 hover:text-primary-600 font-medium transition-colors"
              >
                Features
              </Link>
              <Link 
                to="/pricing" 
                className="text-neutral-700 hover:text-primary-600 font-medium transition-colors"
              >
                Pricing
              </Link>
              <Link 
                to="/contact" 
                className="text-neutral-700 hover:text-primary-600 font-medium transition-colors"
              >
                Contact
              </Link>
            </nav>
          )}

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {!isAuthPage ? (
              <>
                <Link 
                  to="/signin" 
                  className="flex items-center space-x-2 text-neutral-700 hover:text-primary-600 font-medium transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </Link>
                <Link 
                  to="/signup" 
                  className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Sign Up</span>
                </Link>
              </>
            ) : (
              <Link 
                to="/" 
                className="text-neutral-700 hover:text-primary-600 font-medium transition-colors"
              >
                ← Back to Home
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
