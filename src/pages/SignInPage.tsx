import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, MapPin, Navigation, Satellite } from 'lucide-react';

const SignInPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Dummy authentication
    const validCredentials = {
      email: 'admin@livetrack.com',
      password: 'admin123'
    };

    if (formData.email === validCredentials.email && formData.password === validCredentials.password) {
      // Store authentication state (in a real app, you'd use proper auth management)
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', formData.email);

      // Redirect to dashboard
      navigate('/dashboard');
    } else {
      alert('Invalid credentials! Please use:\nEmail: admin@livetrack.com\nPassword: admin123');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - GPS Background */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        {/* Animated GPS Elements */}
        <div className="absolute inset-0">
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className="border border-white border-opacity-20"></div>
              ))}
            </div>
          </div>
          
          {/* Floating GPS Icons */}
          <div className="absolute top-20 left-20 animate-pulse">
            <MapPin className="w-8 h-8 text-secondary-400" />
          </div>
          <div className="absolute top-40 right-32 animate-pulse delay-1000">
            <Navigation className="w-6 h-6 text-secondary-300" />
          </div>
          <div className="absolute bottom-40 left-32 animate-pulse delay-2000">
            <Satellite className="w-10 h-10 text-secondary-500" />
          </div>
          <div className="absolute bottom-20 right-20 animate-pulse delay-500">
            <MapPin className="w-6 h-6 text-secondary-400" />
          </div>
          
          {/* Radar Circles */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-64 h-64 border border-secondary-400 border-opacity-30 rounded-full animate-ping"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-secondary-400 border-opacity-40 rounded-full animate-ping delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-secondary-400 border-opacity-50 rounded-full animate-ping delay-2000"></div>
          </div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 text-white">
          <h2 className="text-4xl font-bold mb-6">Welcome Back to LiveTrack</h2>
          <p className="text-xl text-primary-100 mb-8">
            Access your vehicle tracking dashboard and monitor your fleet in real-time.
          </p>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-secondary-400 rounded-full"></div>
              <span className="text-primary-100">Real-time GPS tracking</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-secondary-400 rounded-full"></div>
              <span className="text-primary-100">Advanced analytics</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-secondary-400 rounded-full"></div>
              <span className="text-primary-100">24/7 monitoring</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign In Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12 bg-white">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl mx-auto mb-4">
              <Navigation className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-neutral-900">Sign In</h2>
            <p className="mt-2 text-neutral-600">Access your LiveTrack dashboard</p>

            {/* Demo Credentials */}
            <div className="mt-4 p-4 bg-primary-50 border border-primary-200 rounded-lg">
              <p className="text-sm font-medium text-primary-800 mb-2">Demo Credentials:</p>
              <p className="text-sm text-primary-700">Email: admin@livetrack.com</p>
              <p className="text-sm text-primary-700">Password: admin123</p>
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field pr-10"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-neutral-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-neutral-400" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-neutral-700">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <Link to="/forgot-password" className="text-primary-600 hover:text-primary-500">
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-3 text-lg"
            >
              Sign In
            </button>

            <div className="text-center">
              <span className="text-neutral-600">Don't have an account? </span>
              <Link to="/signup" className="text-primary-600 hover:text-primary-500 font-medium">
                Sign up
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
