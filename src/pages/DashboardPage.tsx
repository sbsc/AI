import React, { useState } from 'react';
import { 
  Car, 
  Users, 
  MapPin, 
  TrendingUp, 
  Filter,
  Search,
  Calendar,
  MoreVertical
} from 'lucide-react';

const DashboardPage: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const stats = [
    {
      title: 'Total Vehicles',
      value: '156',
      change: '+15%',
      changeType: 'positive',
      icon: <Car className="w-6 h-6 text-primary-600" />
    },
    {
      title: 'Active Clients',
      value: '62',
      change: '+12%',
      changeType: 'positive',
      icon: <Users className="w-6 h-6 text-secondary-600" />
    },
    {
      title: 'Online Vehicles',
      value: '142',
      change: '+8%',
      changeType: 'positive',
      icon: <MapPin className="w-6 h-6 text-accent-600" />
    },
    {
      title: 'Fuel Efficiency',
      value: '87%',
      change: '+5%',
      changeType: 'positive',
      icon: <TrendingUp className="w-6 h-6 text-neutral-600" />
    }
  ];

  const recentVehicles = [
    { id: 'FL001', name: 'Freightliner Cascadia', client: 'Global Logistics Inc', status: 'online', location: 'New York, NY', speed: '65 mph', fuel: '78%' },
    { id: 'FL002', name: 'Mercedes Sprinter', client: 'Express Delivery Co', status: 'online', location: 'Los Angeles, CA', speed: '45 mph', fuel: '92%' },
    { id: 'FL003', name: 'Ford Transit', client: 'Quick Courier Services', status: 'offline', location: 'Chicago, IL', speed: '0 mph', fuel: '45%' },
    { id: 'FL004', name: 'Volvo VNL', client: 'Interstate Freight', status: 'online', location: 'Houston, TX', speed: '72 mph', fuel: '65%' },
    { id: 'FL005', name: 'Isuzu NPR', client: 'City Distribution', status: 'maintenance', location: 'Phoenix, AZ', speed: '0 mph', fuel: '88%' },
    { id: 'FL006', name: 'Peterbilt 579', client: 'Long Haul Transport', status: 'online', location: 'Miami, FL', speed: '68 mph', fuel: '72%' },
    { id: 'FL007', name: 'Ram ProMaster', client: 'Local Delivery Plus', status: 'online', location: 'Seattle, WA', speed: '35 mph', fuel: '56%' },
    { id: 'FL008', name: 'Kenworth T680', client: 'Cross Country Cargo', status: 'online', location: 'Denver, CO', speed: '70 mph', fuel: '81%' },
    { id: 'FL009', name: 'Chevrolet Express', client: 'Metro Services', status: 'offline', location: 'Boston, MA', speed: '0 mph', fuel: '34%' },
    { id: 'FL010', name: 'Mack Anthem', client: 'Heavy Duty Logistics', status: 'online', location: 'Atlanta, GA', speed: '63 mph', fuel: '69%' }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Vehicles' },
    { value: 'online', label: 'Online' },
    { value: 'offline', label: 'Offline' },
    { value: 'maintenance', label: 'Maintenance' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-secondary-100 text-secondary-800';
      case 'offline':
        return 'bg-neutral-100 text-neutral-800';
      case 'maintenance':
        return 'bg-accent-100 text-accent-800';
      default:
        return 'bg-neutral-100 text-neutral-800';
    }
  };

  return (
    <div className="p-6 bg-neutral-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Dashboard</h1>
        <p className="text-neutral-600">Welcome back! Here's what's happening with your fleet.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                <p className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-secondary-600' : 'text-accent-600'
                }`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className="p-3 bg-neutral-50 rounded-lg">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="card mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h2 className="text-xl font-semibold text-neutral-900">Vehicle Overview</h2>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search vehicles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full sm:w-64"
              />
            </div>

            {/* Filter Dropdown */}
            <div className="relative">
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="appearance-none bg-white border border-neutral-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {filterOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Filter className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
            </div>

            {/* Date Filter */}
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="date"
                className="pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Vehicle ID</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Client</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Location</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Speed</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Fuel</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentVehicles.map((vehicle, index) => (
                <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="py-3 px-4 font-medium text-neutral-900">{vehicle.id}</td>
                  <td className="py-3 px-4 text-neutral-700">{vehicle.name}</td>
                  <td className="py-3 px-4 text-neutral-700">{vehicle.client}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(vehicle.status)}`}>
                      {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-neutral-700">{vehicle.location}</td>
                  <td className="py-3 px-4 text-neutral-700">{vehicle.speed}</td>
                  <td className="py-3 px-4">
                    <span className={`font-medium ${parseInt(vehicle.fuel) > 50 ? 'text-secondary-600' : 'text-accent-600'}`}>
                      {vehicle.fuel}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="p-1 hover:bg-neutral-100 rounded">
                      <MoreVertical className="w-4 h-4 text-neutral-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
