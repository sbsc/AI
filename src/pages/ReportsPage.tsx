import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Calendar, 
  Filter,
  FileText,
  Fuel,
  Clock,
  MapPin,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

const ReportsPage: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState('7days');

  const reportTypes = [
    { id: 'overview', name: 'Fleet Overview', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'fuel', name: 'Fuel Analysis', icon: <Fuel className="w-5 h-5" /> },
    { id: 'driver', name: 'Driver Performance', icon: <Clock className="w-5 h-5" /> },
    { id: 'routes', name: 'Route Efficiency', icon: <MapPin className="w-5 h-5" /> },
    { id: 'maintenance', name: 'Maintenance Reports', icon: <AlertTriangle className="w-5 h-5" /> }
  ];

  const overviewStats = [
    {
      title: 'Total Distance',
      value: '12,847 mi',
      change: '+8.2%',
      changeType: 'positive',
      icon: <MapPin className="w-6 h-6 text-primary-600" />
    },
    {
      title: 'Fuel Consumed',
      value: '2,156 gal',
      change: '-3.1%',
      changeType: 'positive',
      icon: <Fuel className="w-6 h-6 text-secondary-600" />
    },
    {
      title: 'Active Hours',
      value: '1,847 hrs',
      change: '+12.5%',
      changeType: 'positive',
      icon: <Clock className="w-6 h-6 text-accent-600" />
    },
    {
      title: 'Incidents',
      value: '3',
      change: '-50%',
      changeType: 'positive',
      icon: <AlertTriangle className="w-6 h-6 text-neutral-600" />
    }
  ];

  const fuelData = [
    { vehicle: 'FL001 - Freightliner Cascadia', consumption: 156.8, efficiency: 6.2, cost: 487.12 },
    { vehicle: 'FL002 - Mercedes Sprinter', consumption: 89.4, efficiency: 18.5, cost: 278.14 },
    { vehicle: 'FL003 - Ford Transit', consumption: 112.7, efficiency: 14.2, cost: 350.41 },
    { vehicle: 'FL004 - Volvo VNL', consumption: 178.3, efficiency: 5.8, cost: 554.53 },
    { vehicle: 'FL005 - Isuzu NPR', consumption: 95.6, efficiency: 12.8, cost: 297.36 }
  ];

  const driverPerformance = [
    { 
      driver: 'John Smith', 
      vehicle: 'FL001',
      score: 92, 
      miles: 2847, 
      incidents: 0, 
      fuelEfficiency: 6.2,
      status: 'excellent'
    },
    { 
      driver: 'Sarah Johnson', 
      vehicle: 'FL002',
      score: 88, 
      miles: 1956, 
      incidents: 1, 
      fuelEfficiency: 18.5,
      status: 'good'
    },
    { 
      driver: 'Mike Wilson', 
      vehicle: 'FL003',
      score: 76, 
      miles: 1634, 
      incidents: 2, 
      fuelEfficiency: 14.2,
      status: 'average'
    },
    { 
      driver: 'Emily Davis', 
      vehicle: 'FL004',
      score: 94, 
      miles: 3124, 
      incidents: 0, 
      fuelEfficiency: 5.8,
      status: 'excellent'
    },
    { 
      driver: 'David Brown', 
      vehicle: 'FL005',
      score: 82, 
      miles: 1286, 
      incidents: 1, 
      fuelEfficiency: 12.8,
      status: 'good'
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-secondary-600 bg-secondary-100';
    if (score >= 80) return 'text-yellow-600 bg-yellow-100';
    return 'text-accent-600 bg-accent-100';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'text-secondary-600 bg-secondary-100';
      case 'good':
        return 'text-yellow-600 bg-yellow-100';
      case 'average':
        return 'text-accent-600 bg-accent-100';
      default:
        return 'text-neutral-600 bg-neutral-100';
    }
  };

  const renderOverviewReport = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                <p className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-secondary-600' : 'text-accent-600'
                }`}>
                  {stat.changeType === 'positive' ? <TrendingUp className="w-4 h-4 inline mr-1" /> : <TrendingDown className="w-4 h-4 inline mr-1" />}
                  {stat.change} from last period
                </p>
              </div>
              <div className="p-3 bg-neutral-50 rounded-lg">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Fleet Activity Trends</h3>
        <div className="h-64 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
            <p className="text-neutral-600">Interactive chart would be displayed here</p>
            <p className="text-sm text-neutral-500">Showing distance, fuel consumption, and efficiency trends</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFuelReport = () => (
    <div className="bg-white rounded-xl shadow-sm">
      <div className="p-6 border-b border-neutral-200">
        <h3 className="text-lg font-semibold text-neutral-900">Fuel Consumption Analysis</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-200">
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Vehicle</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Consumption (gal)</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Efficiency (mpg)</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Cost ($)</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Status</th>
            </tr>
          </thead>
          <tbody>
            {fuelData.map((item, index) => (
              <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50">
                <td className="py-3 px-6 font-medium text-neutral-900">{item.vehicle}</td>
                <td className="py-3 px-6 text-neutral-700">{item.consumption}</td>
                <td className="py-3 px-6 text-neutral-700">{item.efficiency}</td>
                <td className="py-3 px-6 text-neutral-700">${item.cost}</td>
                <td className="py-3 px-6">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.efficiency > 15 ? 'bg-secondary-100 text-secondary-800' :
                    item.efficiency > 10 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-accent-100 text-accent-800'
                  }`}>
                    {item.efficiency > 15 ? 'Excellent' : item.efficiency > 10 ? 'Good' : 'Needs Attention'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderDriverReport = () => (
    <div className="bg-white rounded-xl shadow-sm">
      <div className="p-6 border-b border-neutral-200">
        <h3 className="text-lg font-semibold text-neutral-900">Driver Performance Scorecard</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-200">
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Driver</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Vehicle</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Score</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Miles Driven</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Incidents</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Fuel Efficiency</th>
              <th className="text-left py-3 px-6 font-semibold text-neutral-900">Status</th>
            </tr>
          </thead>
          <tbody>
            {driverPerformance.map((driver, index) => (
              <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50">
                <td className="py-3 px-6 font-medium text-neutral-900">{driver.driver}</td>
                <td className="py-3 px-6 text-neutral-700">{driver.vehicle}</td>
                <td className="py-3 px-6">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(driver.score)}`}>
                    {driver.score}
                  </span>
                </td>
                <td className="py-3 px-6 text-neutral-700">{driver.miles.toLocaleString()}</td>
                <td className="py-3 px-6 text-neutral-700">{driver.incidents}</td>
                <td className="py-3 px-6 text-neutral-700">{driver.fuelEfficiency} mpg</td>
                <td className="py-3 px-6">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(driver.status)}`}>
                    {driver.status.charAt(0).toUpperCase() + driver.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderReportContent = () => {
    switch (selectedReport) {
      case 'fuel':
        return renderFuelReport();
      case 'driver':
        return renderDriverReport();
      case 'routes':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Route Efficiency Analysis</h3>
            <div className="h-64 bg-gradient-to-r from-secondary-50 to-accent-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
                <p className="text-neutral-600">Route optimization data would be displayed here</p>
              </div>
            </div>
          </div>
        );
      case 'maintenance':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Maintenance Schedule & History</h3>
            <div className="h-64 bg-gradient-to-r from-accent-50 to-primary-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <AlertTriangle className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
                <p className="text-neutral-600">Maintenance reports would be displayed here</p>
              </div>
            </div>
          </div>
        );
      default:
        return renderOverviewReport();
    }
  };

  return (
    <div className="p-6 bg-neutral-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Reports & Analytics</h1>
          <p className="text-neutral-600">Comprehensive fleet performance insights and analytics</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="1year">Last Year</option>
          </select>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Report Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4">Report Types</h2>
            <nav className="space-y-2">
              {reportTypes.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    selectedReport === report.id
                      ? 'bg-primary-50 text-primary-700 border border-primary-200'
                      : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                  }`}
                >
                  {report.icon}
                  <span className="font-medium">{report.name}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Report Content */}
        <div className="lg:col-span-3">
          {renderReportContent()}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
