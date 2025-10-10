import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Car,
  MapPin,
  Calendar
} from 'lucide-react';

interface Vehicle {
  id: string;
  name: string;
  type: string;
  licensePlate: string;
  client: string;
  status: 'online' | 'offline' | 'maintenance';
  location: string;
  lastUpdate: string;
  fuelLevel: number;
}

const VehiclesPage: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    {
      id: 'V001',
      name: 'Truck Alpha',
      type: 'Truck',
      licensePlate: 'ABC-123',
      client: 'ABC Logistics',
      status: 'online',
      location: 'New York, NY',
      lastUpdate: '2 mins ago',
      fuelLevel: 85
    },
    {
      id: 'V002',
      name: 'Van Beta',
      type: 'Van',
      licensePlate: 'XYZ-456',
      client: 'XYZ Transport',
      status: 'offline',
      location: 'Los Angeles, CA',
      lastUpdate: '1 hour ago',
      fuelLevel: 45
    },
    {
      id: 'V003',
      name: 'Car Gamma',
      type: 'Car',
      licensePlate: 'DEF-789',
      client: 'Quick Delivery',
      status: 'online',
      location: 'Chicago, IL',
      lastUpdate: '5 mins ago',
      fuelLevel: 92
    },
    {
      id: 'V004',
      name: 'Truck Delta',
      type: 'Truck',
      licensePlate: 'GHI-012',
      client: 'Fast Freight',
      status: 'maintenance',
      location: 'Houston, TX',
      lastUpdate: '3 hours ago',
      fuelLevel: 30
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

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

  const getFuelLevelColor = (level: number) => {
    if (level > 70) return 'text-secondary-600';
    if (level > 30) return 'text-yellow-600';
    return 'text-accent-600';
  };

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 bg-neutral-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Vehicles</h1>
          <p className="text-neutral-600">Manage your fleet vehicles and track their status</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="w-5 h-5" />
          <span>Add Vehicle</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Car className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600">Total Vehicles</p>
              <p className="text-2xl font-bold text-neutral-900">{vehicles.length}</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-secondary-100 rounded-lg">
              <MapPin className="w-6 h-6 text-secondary-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600">Online</p>
              <p className="text-2xl font-bold text-neutral-900">
                {vehicles.filter(v => v.status === 'online').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-neutral-100 rounded-lg">
              <Car className="w-6 h-6 text-neutral-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600">Offline</p>
              <p className="text-2xl font-bold text-neutral-900">
                {vehicles.filter(v => v.status === 'offline').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent-100 rounded-lg">
              <Car className="w-6 h-6 text-accent-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600">Maintenance</p>
              <p className="text-2xl font-bold text-neutral-900">
                {vehicles.filter(v => v.status === 'maintenance').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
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

            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none bg-white border border-neutral-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="online">Online</option>
                <option value="offline">Offline</option>
                <option value="maintenance">Maintenance</option>
              </select>
              <Filter className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
            </div>
          </div>

          <div className="text-sm text-neutral-600">
            Showing {filteredVehicles.length} of {vehicles.length} vehicles
          </div>
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Vehicle</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Type</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">License Plate</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Client</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Location</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Fuel</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Last Update</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVehicles.map((vehicle, index) => (
                <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                        <Car className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium text-neutral-900">{vehicle.name}</p>
                        <p className="text-sm text-neutral-500">{vehicle.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-neutral-700">{vehicle.type}</td>
                  <td className="py-3 px-4 font-mono text-neutral-700">{vehicle.licensePlate}</td>
                  <td className="py-3 px-4 text-neutral-700">{vehicle.client}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(vehicle.status)}`}>
                      {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-neutral-700">{vehicle.location}</td>
                  <td className="py-3 px-4">
                    <span className={`font-medium ${getFuelLevelColor(vehicle.fuelLevel)}`}>
                      {vehicle.fuelLevel}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-neutral-500 text-sm">{vehicle.lastUpdate}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 hover:bg-neutral-100 rounded text-neutral-400 hover:text-primary-600">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 hover:bg-neutral-100 rounded text-neutral-400 hover:text-secondary-600">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 hover:bg-neutral-100 rounded text-neutral-400 hover:text-accent-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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

export default VehiclesPage;
