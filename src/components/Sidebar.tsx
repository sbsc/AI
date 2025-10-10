import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Car, 
  Users, 
  MapPin, 
  BarChart3, 
  Settings, 
  LogOut,
  Navigation
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail') || 'admin@livetrack.com';

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    navigate('/signin');
  };

  const menuItems = [
    {
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: 'Dashboard',
      path: '/dashboard',
      active: location.pathname === '/dashboard'
    },
    {
      icon: <Car className="w-5 h-5" />,
      label: 'Vehicles',
      path: '/dashboard/vehicles',
      active: location.pathname.includes('/vehicles')
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: 'Clients',
      path: '/dashboard/clients',
      active: location.pathname.includes('/clients')
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Live Tracking',
      path: '/dashboard/tracking',
      active: location.pathname.includes('/tracking')
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      label: 'Reports',
      path: '/dashboard/reports',
      active: location.pathname.includes('/reports')
    },
    {
      icon: <Settings className="w-5 h-5" />,
      label: 'Settings',
      path: '/dashboard/settings',
      active: location.pathname.includes('/settings')
    }
  ];

  return (
    <div className="bg-white h-screen w-64 shadow-lg border-r border-neutral-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-neutral-200">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg">
            <Navigation className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-neutral-900">LiveTrack</h1>
            <p className="text-xs text-neutral-500">Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
              item.active
                ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-neutral-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-sm">
              {userEmail.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-neutral-900 truncate">{userEmail}</p>
            <p className="text-xs text-neutral-500">Administrator</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 w-full px-4 py-2 text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 rounded-lg transition-colors duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
