import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Users,
  Building,
  Phone,
  Mail
} from 'lucide-react';

interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  vehicleCount: number;
  status: 'active' | 'inactive';
  joinDate: string;
  lastActivity: string;
}

const ClientsPage: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([
    {
      id: 'C001',
      name: 'John Smith',
      company: 'ABC Logistics',
      email: 'john@abclogistics.com',
      phone: '+1 (555) 123-4567',
      vehicleCount: 25,
      status: 'active',
      joinDate: '2023-01-15',
      lastActivity: '2 hours ago'
    },
    {
      id: 'C002',
      name: 'Sarah Johnson',
      company: 'XYZ Transport',
      email: 'sarah@xyztransport.com',
      phone: '+1 (555) 234-5678',
      vehicleCount: 18,
      status: 'active',
      joinDate: '2023-03-22',
      lastActivity: '1 day ago'
    },
    {
      id: 'C003',
      name: 'Mike Davis',
      company: 'Quick Delivery',
      email: 'mike@quickdelivery.com',
      phone: '+1 (555) 345-6789',
      vehicleCount: 12,
      status: 'active',
      joinDate: '2023-05-10',
      lastActivity: '30 mins ago'
    },
    {
      id: 'C004',
      name: 'Lisa Wilson',
      company: 'Fast Freight',
      email: 'lisa@fastfreight.com',
      phone: '+1 (555) 456-7890',
      vehicleCount: 8,
      status: 'inactive',
      joinDate: '2023-02-28',
      lastActivity: '1 week ago'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-secondary-100 text-secondary-800';
      case 'inactive':
        return 'bg-neutral-100 text-neutral-800';
      default:
        return 'bg-neutral-100 text-neutral-800';
    }
  };

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 bg-neutral-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Clients</h1>
          <p className="text-neutral-600">Manage your clients and their vehicle assignments</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="w-5 h-5" />
          <span>Add Client</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Users className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600">Total Clients</p>
              <p className="text-2xl font-bold text-neutral-900">{clients.length}</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-secondary-100 rounded-lg">
              <Users className="w-6 h-6 text-secondary-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600">Active</p>
              <p className="text-2xl font-bold text-neutral-900">
                {clients.filter(c => c.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-neutral-100 rounded-lg">
              <Users className="w-6 h-6 text-neutral-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600">Inactive</p>
              <p className="text-2xl font-bold text-neutral-900">
                {clients.filter(c => c.status === 'inactive').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent-100 rounded-lg">
              <Building className="w-6 h-6 text-accent-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600">Total Vehicles</p>
              <p className="text-2xl font-bold text-neutral-900">
                {clients.reduce((sum, client) => sum + client.vehicleCount, 0)}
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
                placeholder="Search clients..."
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
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <Filter className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
            </div>
          </div>

          <div className="text-sm text-neutral-600">
            Showing {filteredClients.length} of {clients.length} clients
          </div>
        </div>
      </div>

      {/* Clients Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Client</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Company</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Contact</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Vehicles</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Join Date</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Last Activity</th>
                <th className="text-left py-3 px-4 font-semibold text-neutral-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client, index) => (
                <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-semibold text-sm">
                          {client.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-neutral-900">{client.name}</p>
                        <p className="text-sm text-neutral-500">{client.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4 text-neutral-400" />
                      <span className="text-neutral-700">{client.company}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-neutral-400" />
                        <span className="text-sm text-neutral-700">{client.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-neutral-400" />
                        <span className="text-sm text-neutral-700">{client.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-neutral-900">{client.vehicleCount}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(client.status)}`}>
                      {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-neutral-700">{client.joinDate}</td>
                  <td className="py-3 px-4 text-neutral-500 text-sm">{client.lastActivity}</td>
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

export default ClientsPage;
