import React, { useState, useEffect } from 'react';
import LiveMap from '../components/LiveMap';
import {
  MapPin,
  Navigation,
  Car,
  Clock,
  Fuel,
  Gauge,
  AlertTriangle,
  CheckCircle,
  Filter,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Plus,
  Edit,
  Save,
  X
} from 'lucide-react';

const LiveTrackingPage: React.FC = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showAddVehicle, setShowAddVehicle] = useState(false);
  const [showAddClient, setShowAddClient] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<string | null>(null);
  const [editingClient, setEditingClient] = useState<string | null>(null);

  // Indian vehicle data with live tracking information
  const [vehicles, setVehicles] = useState([
    {
      id: 'MH001',
      name: 'Tata Prima 4940.S',
      driver: 'Rajesh Kumar',
      client: 'Reliance Industries',
      status: 'moving' as const,
      speed: 65,
      fuel: 78,
      location: { lat: 19.0760, lng: 72.8777, address: 'Mumbai, Maharashtra' },
      destination: 'Pune, Maharashtra',
      eta: '2:30 PM',
      route: [
        { lat: 19.0760, lng: 72.8777 },
        { lat: 18.9068, lng: 73.3450 },
        { lat: 18.7465, lng: 73.6815 },
        { lat: 18.5204, lng: 73.8567 }
      ]
    },
    {
      id: 'DL002',
      name: 'Mahindra Bolero Pickup',
      driver: 'Priya Sharma',
      client: 'Flipkart Logistics',
      status: 'moving' as const,
      speed: 45,
      fuel: 92,
      location: { lat: 28.7041, lng: 77.1025, address: 'Delhi, NCR' },
      destination: 'Gurgaon, Haryana',
      eta: '4:15 PM',
      route: [
        { lat: 28.7041, lng: 77.1025 },
        { lat: 28.6692, lng: 77.0854 },
        { lat: 28.4595, lng: 77.0266 },
        { lat: 28.4089, lng: 76.9956 }
      ]
    },
    {
      id: 'KA003',
      name: 'Ashok Leyland Dost',
      driver: 'Suresh Reddy',
      client: 'BigBasket',
      status: 'idle' as const,
      speed: 0,
      fuel: 45,
      location: { lat: 12.9716, lng: 77.5946, address: 'Bangalore, Karnataka' },
      destination: 'Mysore, Karnataka',
      eta: 'Stopped',
      route: []
    },
    {
      id: 'TN004',
      name: 'Eicher Pro 1049',
      driver: 'Lakshmi Narayanan',
      client: 'Amazon Logistics',
      status: 'moving' as const,
      speed: 72,
      fuel: 65,
      location: { lat: 13.0827, lng: 80.2707, address: 'Chennai, Tamil Nadu' },
      destination: 'Coimbatore, Tamil Nadu',
      eta: '6:45 PM',
      route: [
        { lat: 13.0827, lng: 80.2707 },
        { lat: 12.8406, lng: 79.6947 },
        { lat: 11.6643, lng: 78.1460 },
        { lat: 11.0168, lng: 76.9558 }
      ]
    },
    {
      id: 'WB005',
      name: 'Force Traveller',
      driver: 'Amit Ghosh',
      client: 'Swiggy',
      status: 'maintenance' as const,
      speed: 0,
      fuel: 88,
      location: { lat: 22.5726, lng: 88.3639, address: 'Kolkata, West Bengal' },
      destination: 'Service Center',
      eta: 'In Service',
      route: []
    },
    {
      id: 'GJ006',
      name: 'Tata Ace Gold',
      driver: 'Kiran Patel',
      client: 'Zomato',
      status: 'moving' as const,
      speed: 38,
      fuel: 56,
      location: { lat: 23.0225, lng: 72.5714, address: 'Ahmedabad, Gujarat' },
      destination: 'Surat, Gujarat',
      eta: '3:20 PM',
      route: [
        { lat: 23.0225, lng: 72.5714 },
        { lat: 22.7196, lng: 72.6369 },
        { lat: 21.1702, lng: 72.8311 }
      ]
    }
  ]);

  // Client data
  const [clients, setClients] = useState([
    { id: 'C001', name: 'Reliance Industries', contact: 'Mukesh Ambani', phone: '+91 98765 43210', vehicles: 1 },
    { id: 'C002', name: 'Flipkart Logistics', contact: 'Binny Bansal', phone: '+91 98765 43211', vehicles: 1 },
    { id: 'C003', name: 'BigBasket', contact: 'Hari Menon', phone: '+91 98765 43212', vehicles: 1 },
    { id: 'C004', name: 'Amazon Logistics', contact: 'Amit Agarwal', phone: '+91 98765 43213', vehicles: 1 },
    { id: 'C005', name: 'Swiggy', contact: 'Sriharsha Majety', phone: '+91 98765 43214', vehicles: 1 },
    { id: 'C006', name: 'Zomato', contact: 'Deepinder Goyal', phone: '+91 98765 43215', vehicles: 1 }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'moving':
        return 'bg-secondary-100 text-secondary-800';
      case 'idle':
        return 'bg-yellow-100 text-yellow-800';
      case 'maintenance':
        return 'bg-accent-100 text-accent-800';
      default:
        return 'bg-neutral-100 text-neutral-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'moving':
        return <Navigation className="w-4 h-4 text-secondary-600" />;
      case 'idle':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'maintenance':
        return <AlertTriangle className="w-4 h-4 text-accent-600" />;
      default:
        return <Car className="w-4 h-4 text-neutral-600" />;
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const filteredVehicles = vehicles.filter(vehicle =>
    filterStatus === 'all' || vehicle.status === filterStatus
  );

  // Add/Edit Vehicle Functions
  const handleAddVehicle = (vehicleData: any) => {
    const newVehicle = {
      id: `VH${String(vehicles.length + 1).padStart(3, '0')}`,
      ...vehicleData,
      status: 'idle' as const,
      speed: 0,
      fuel: 100,
      eta: 'Not Started',
      route: []
    };
    setVehicles([...vehicles, newVehicle]);
    setShowAddVehicle(false);
  };

  const handleEditVehicle = (vehicleId: string, vehicleData: any) => {
    setVehicles(vehicles.map(v =>
      v.id === vehicleId ? { ...v, ...vehicleData } : v
    ));
    setEditingVehicle(null);
  };

  const handleDeleteVehicle = (vehicleId: string) => {
    setVehicles(vehicles.filter(v => v.id !== vehicleId));
  };

  // Add/Edit Client Functions
  const handleAddClient = (clientData: any) => {
    const newClient = {
      id: `C${String(clients.length + 1).padStart(3, '0')}`,
      ...clientData,
      vehicles: 0
    };
    setClients([...clients, newClient]);
    setShowAddClient(false);
  };

  const handleEditClient = (clientId: string, clientData: any) => {
    setClients(clients.map(c =>
      c.id === clientId ? { ...c, ...clientData } : c
    ));
    setEditingClient(null);
  };

  const handleDeleteClient = (clientId: string) => {
    setClients(clients.filter(c => c.id !== clientId));
  };

  return (
    <div className="p-6 bg-neutral-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Live Tracking</h1>
          <p className="text-neutral-600">Real-time vehicle monitoring and route tracking</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <button
            onClick={handleRefresh}
            className={`flex items-center space-x-2 px-4 py-2 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors ${
              isRefreshing ? 'animate-pulse' : ''
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Vehicles</option>
            <option value="moving">Moving</option>
            <option value="idle">Idle</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Collapsible Sidebar */}
        <div className={`transition-all duration-300 ${isSidebarCollapsed ? 'w-16' : 'w-80'} flex-shrink-0`}>
          <div className="bg-white rounded-xl shadow-sm h-full">
            {/* Sidebar Header */}
            <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
              {!isSidebarCollapsed && (
                <h2 className="text-xl font-semibold text-neutral-900">Fleet Control</h2>
              )}
              <button
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              >
                {isSidebarCollapsed ? (
                  <ChevronRight className="w-5 h-5 text-neutral-600" />
                ) : (
                  <ChevronLeft className="w-5 h-5 text-neutral-600" />
                )}
              </button>
            </div>

            {!isSidebarCollapsed && (
              <div className="p-4 space-y-4">
                {/* Quick Actions */}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-neutral-700 uppercase tracking-wide">Quick Actions</h3>
                  <button
                    onClick={() => setShowAddVehicle(true)}
                    className="w-full flex items-center space-x-2 px-3 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Vehicle</span>
                  </button>
                  <button
                    onClick={() => setShowAddClient(true)}
                    className="w-full flex items-center space-x-2 px-3 py-2 bg-secondary-50 text-secondary-700 rounded-lg hover:bg-secondary-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Client</span>
                  </button>
                </div>

                {/* Fleet Status */}
                <div>
                  <h3 className="text-sm font-semibold text-neutral-700 uppercase tracking-wide mb-3">Fleet Status</h3>

                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {filteredVehicles.map((vehicle) => (
                      <div
                        key={vehicle.id}
                        onClick={() => setSelectedVehicle(vehicle.id)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          selectedVehicle === vehicle.id
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <div className="p-1 bg-neutral-100 rounded">
                              {getStatusIcon(vehicle.status)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="font-medium text-neutral-900 text-sm truncate">{vehicle.name}</h4>
                              <p className="text-xs text-neutral-600 truncate">{vehicle.driver}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingVehicle(vehicle.id);
                              }}
                              className="p-1 hover:bg-neutral-200 rounded"
                            >
                              <Edit className="w-3 h-3 text-neutral-500" />
                            </button>
                            <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getStatusColor(vehicle.status)}`}>
                              {vehicle.status.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center space-x-1">
                            <Gauge className="w-3 h-3 text-neutral-500" />
                            <span className="text-neutral-600">{vehicle.speed} km/h</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Fuel className="w-3 h-3 text-neutral-500" />
                            <span className="text-neutral-600">{vehicle.fuel}%</span>
                          </div>
                        </div>

                        <div className="mt-2 pt-2 border-t border-neutral-200">
                          <div className="flex items-center space-x-1 text-xs">
                            <MapPin className="w-3 h-3 text-neutral-500" />
                            <span className="text-neutral-600 truncate">{vehicle.location.address}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Client List */}
                <div>
                  <h3 className="text-sm font-semibold text-neutral-700 uppercase tracking-wide mb-3">Clients</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {clients.map((client) => (
                      <div
                        key={client.id}
                        className="p-3 rounded-lg border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="min-w-0 flex-1">
                            <h4 className="font-medium text-neutral-900 text-sm truncate">{client.name}</h4>
                            <p className="text-xs text-neutral-600 truncate">{client.contact}</p>
                          </div>
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() => setEditingClient(client.id)}
                              className="p-1 hover:bg-neutral-200 rounded"
                            >
                              <Edit className="w-3 h-3 text-neutral-500" />
                            </button>
                            <span className="text-xs text-neutral-500">{client.vehicles} vehicles</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Map View */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden h-full">
            <div className="p-4 border-b border-neutral-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-neutral-900">Live Map View - India</h2>
                <p className="text-sm text-neutral-600">Interactive map with Google tiles</p>
              </div>
            </div>

            {/* Leaflet Map Container */}
            <LiveMap
              vehicles={filteredVehicles}
              selectedVehicle={selectedVehicle}
              onVehicleSelect={setSelectedVehicle}
              isFullscreen={isFullscreen}
              onToggleFullscreen={() => setIsFullscreen(!isFullscreen)}
            />
          </div>
        </div>
      </div>

      {/* Add Vehicle Modal */}
      {showAddVehicle && (
        <VehicleModal
          isOpen={showAddVehicle}
          onClose={() => setShowAddVehicle(false)}
          onSave={handleAddVehicle}
          clients={clients}
          title="Add New Vehicle"
        />
      )}

      {/* Edit Vehicle Modal */}
      {editingVehicle && (
        <VehicleModal
          isOpen={!!editingVehicle}
          onClose={() => setEditingVehicle(null)}
          onSave={(data) => handleEditVehicle(editingVehicle, data)}
          clients={clients}
          vehicle={vehicles.find(v => v.id === editingVehicle)}
          title="Edit Vehicle"
        />
      )}

      {/* Add Client Modal */}
      {showAddClient && (
        <ClientModal
          isOpen={showAddClient}
          onClose={() => setShowAddClient(false)}
          onSave={handleAddClient}
          title="Add New Client"
        />
      )}

      {/* Edit Client Modal */}
      {editingClient && (
        <ClientModal
          isOpen={!!editingClient}
          onClose={() => setEditingClient(null)}
          onSave={(data) => handleEditClient(editingClient, data)}
          client={clients.find(c => c.id === editingClient)}
          title="Edit Client"
        />
      )}
    </div>
  );
};

// Vehicle Modal Component
const VehicleModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  clients: any[];
  vehicle?: any;
  title: string;
}> = ({ isOpen, onClose, onSave, clients, vehicle, title }) => {
  const [formData, setFormData] = useState({
    name: vehicle?.name || '',
    driver: vehicle?.driver || '',
    client: vehicle?.client || '',
    location: {
      lat: vehicle?.location?.lat || 20.5937,
      lng: vehicle?.location?.lng || 78.9629,
      address: vehicle?.location?.address || ''
    },
    destination: vehicle?.destination || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-neutral-100 rounded">
            <X className="w-5 h-5 text-neutral-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Vehicle Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Driver Name</label>
            <input
              type="text"
              value={formData.driver}
              onChange={(e) => setFormData({...formData, driver: e.target.value})}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Client</label>
            <select
              value={formData.client}
              onChange={(e) => setFormData({...formData, client: e.target.value})}
              className="input-field"
              required
            >
              <option value="">Select Client</option>
              {clients.map(client => (
                <option key={client.id} value={client.name}>{client.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Current Location</label>
            <input
              type="text"
              value={formData.location.address}
              onChange={(e) => setFormData({
                ...formData,
                location: {...formData.location, address: e.target.value}
              })}
              className="input-field"
              placeholder="e.g., Mumbai, Maharashtra"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Destination</label>
            <input
              type="text"
              value={formData.destination}
              onChange={(e) => setFormData({...formData, destination: e.target.value})}
              className="input-field"
              placeholder="e.g., Pune, Maharashtra"
              required
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              Save Vehicle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Client Modal Component
const ClientModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  client?: any;
  title: string;
}> = ({ isOpen, onClose, onSave, client, title }) => {
  const [formData, setFormData] = useState({
    name: client?.name || '',
    contact: client?.contact || '',
    phone: client?.phone || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-neutral-100 rounded">
            <X className="w-5 h-5 text-neutral-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Company Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Contact Person</label>
            <input
              type="text"
              value={formData.contact}
              onChange={(e) => setFormData({...formData, contact: e.target.value})}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Phone Number</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="input-field"
              placeholder="+91 98765 43210"
              required
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              Save Client
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LiveTrackingPage;
