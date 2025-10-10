import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { 
  Car, 
  Navigation, 
  Clock, 
  AlertTriangle, 
  Fuel, 
  Gauge,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Layers
} from 'lucide-react';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Vehicle {
  id: string;
  name: string;
  driver: string;
  status: 'moving' | 'idle' | 'maintenance';
  speed: number;
  fuel: number;
  location: { lat: number; lng: number; address: string };
  destination: string;
  eta: string;
  route: { lat: number; lng: number }[];
}

interface LiveMapProps {
  vehicles: Vehicle[];
  selectedVehicle: string | null;
  onVehicleSelect: (vehicleId: string) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

// Custom map controls component
const MapControls: React.FC<{
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
}> = ({ onToggleFullscreen, isFullscreen }) => {
  const map = useMap();
  const [mapType, setMapType] = useState<'satellite' | 'roadmap' | 'terrain'>('roadmap');

  const handleZoomIn = () => {
    map.zoomIn();
  };

  const handleZoomOut = () => {
    map.zoomOut();
  };

  const handleResetView = () => {
    map.setView([20.5937, 78.9629], 5); // Center of India
  };

  const handleMapTypeChange = () => {
    const types: ('satellite' | 'roadmap' | 'terrain')[] = ['roadmap', 'satellite', 'terrain'];
    const currentIndex = types.indexOf(mapType);
    const nextType = types[(currentIndex + 1) % types.length];
    setMapType(nextType);
  };

  return (
    <div className="absolute top-4 right-4 flex flex-col space-y-2 z-[1000]">
      {/* Fullscreen Toggle */}
      <button
        onClick={onToggleFullscreen}
        className="p-3 bg-white rounded-lg shadow-lg border border-neutral-200 hover:bg-neutral-50 transition-colors"
        title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
      >
        {isFullscreen ? (
          <Minimize2 className="w-5 h-5 text-neutral-700" />
        ) : (
          <Maximize2 className="w-5 h-5 text-neutral-700" />
        )}
      </button>

      {/* Zoom Controls */}
      <button
        onClick={handleZoomIn}
        className="p-3 bg-white rounded-lg shadow-lg border border-neutral-200 hover:bg-neutral-50 transition-colors"
        title="Zoom In"
      >
        <ZoomIn className="w-5 h-5 text-neutral-700" />
      </button>

      <button
        onClick={handleZoomOut}
        className="p-3 bg-white rounded-lg shadow-lg border border-neutral-200 hover:bg-neutral-50 transition-colors"
        title="Zoom Out"
      >
        <ZoomOut className="w-5 h-5 text-neutral-700" />
      </button>

      {/* Reset View */}
      <button
        onClick={handleResetView}
        className="p-3 bg-white rounded-lg shadow-lg border border-neutral-200 hover:bg-neutral-50 transition-colors"
        title="Reset View"
      >
        <RotateCcw className="w-5 h-5 text-neutral-700" />
      </button>

      {/* Map Type Toggle */}
      <button
        onClick={handleMapTypeChange}
        className="p-3 bg-white rounded-lg shadow-lg border border-neutral-200 hover:bg-neutral-50 transition-colors"
        title={`Switch to ${mapType === 'roadmap' ? 'Satellite' : mapType === 'satellite' ? 'Terrain' : 'Roadmap'}`}
      >
        <Layers className="w-5 h-5 text-neutral-700" />
      </button>
    </div>
  );
};

// Custom vehicle marker component
const VehicleMarker: React.FC<{
  vehicle: Vehicle;
  isSelected: boolean;
  onSelect: () => void;
}> = ({ vehicle, isSelected, onSelect }) => {
  const getMarkerIcon = () => {
    const color = vehicle.status === 'moving' ? '#16a34a' : 
                  vehicle.status === 'idle' ? '#eab308' : '#dc2626';
    
    const svgIcon = `
      <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="18" fill="${color}" stroke="white" stroke-width="3"/>
        <path d="M12 16h16v8H12z" fill="white"/>
        <circle cx="15" cy="26" r="2" fill="white"/>
        <circle cx="25" cy="26" r="2" fill="white"/>
        ${vehicle.status === 'moving' ? '<circle cx="20" cy="20" r="12" fill="none" stroke="white" stroke-width="2" opacity="0.5" class="animate-ping"/>' : ''}
      </svg>
    `;

    return L.divIcon({
      html: svgIcon,
      className: 'custom-vehicle-marker',
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20]
    });
  };

  const getStatusIcon = () => {
    switch (vehicle.status) {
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

  const getStatusColor = () => {
    switch (vehicle.status) {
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

  return (
    <Marker
      position={[vehicle.location.lat, vehicle.location.lng]}
      icon={getMarkerIcon()}
      eventHandlers={{
        click: onSelect
      }}
    >
      <Popup className="custom-popup" closeButton={false}>
        <div className="p-4 min-w-[280px]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-neutral-900 text-lg">{vehicle.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
              {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
            </span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="p-1 bg-neutral-100 rounded">
                {getStatusIcon()}
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-900">Driver: {vehicle.driver}</p>
                <p className="text-xs text-neutral-600">{vehicle.location.address}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Gauge className="w-4 h-4 text-neutral-500" />
                <span className="text-neutral-700">{vehicle.speed} mph</span>
              </div>
              <div className="flex items-center space-x-2">
                <Fuel className="w-4 h-4 text-neutral-500" />
                <span className={`font-medium ${vehicle.fuel > 50 ? 'text-secondary-600' : 'text-accent-600'}`}>
                  {vehicle.fuel}%
                </span>
              </div>
            </div>
            
            <div className="pt-3 border-t border-neutral-200">
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-600">→ {vehicle.destination}</span>
                <span className="text-neutral-900 font-medium">{vehicle.eta}</span>
              </div>
            </div>
          </div>
        </div>
      </Popup>
    </Marker>
  );
};

const LiveMap: React.FC<LiveMapProps> = ({ 
  vehicles, 
  selectedVehicle, 
  onVehicleSelect, 
  isFullscreen, 
  onToggleFullscreen 
}) => {
  const [mapType, setMapType] = useState<'satellite' | 'roadmap' | 'terrain'>('roadmap');

  const getTileLayerUrl = () => {
    switch (mapType) {
      case 'satellite':
        return 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}';
      case 'terrain':
        return 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}';
      default:
        return 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}';
    }
  };

  const getRouteColor = (status: string) => {
    switch (status) {
      case 'moving':
        return '#16a34a';
      case 'idle':
        return '#eab308';
      case 'maintenance':
        return '#dc2626';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className={`relative ${isFullscreen ? 'fixed inset-0 z-50 bg-white' : 'h-96 lg:h-[600px]'}`}>
      <MapContainer
        center={[20.5937, 78.9629]} // Center of India
        zoom={5}
        className="w-full h-full"
        zoomControl={false} // We'll use custom controls
      >
        <TileLayer
          url={getTileLayerUrl()}
          attribution='&copy; Google Maps'
          maxZoom={20}
        />

        {/* Vehicle Markers */}
        {vehicles.map((vehicle) => (
          <VehicleMarker
            key={vehicle.id}
            vehicle={vehicle}
            isSelected={selectedVehicle === vehicle.id}
            onSelect={() => onVehicleSelect(vehicle.id)}
          />
        ))}

        {/* Route Lines */}
        {vehicles
          .filter(v => v.status === 'moving' && v.route.length > 0)
          .map((vehicle) => (
            <Polyline
              key={`route-${vehicle.id}`}
              positions={vehicle.route.map(point => [point.lat, point.lng])}
              color={getRouteColor(vehicle.status)}
              weight={4}
              opacity={0.7}
              dashArray="10, 10"
            />
          ))}

        {/* Custom Map Controls */}
        <MapControls 
          onToggleFullscreen={onToggleFullscreen}
          isFullscreen={isFullscreen}
        />
      </MapContainer>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4 border border-neutral-200 z-[1000]">
        <h4 className="font-semibold text-neutral-900 mb-3">Vehicle Status</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-secondary-500 rounded-full"></div>
            <span>Moving ({vehicles.filter(v => v.status === 'moving').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <span>Idle ({vehicles.filter(v => v.status === 'idle').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-accent-500 rounded-full"></div>
            <span>Maintenance ({vehicles.filter(v => v.status === 'maintenance').length})</span>
          </div>
        </div>
      </div>

      {/* Fullscreen Overlay Controls */}
      {isFullscreen && (
        <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 border border-neutral-200 z-[1000]">
          <h2 className="text-xl font-semibold text-neutral-900 mb-2">Live Fleet Tracking</h2>
          <p className="text-sm text-neutral-600">Real-time vehicle monitoring</p>
        </div>
      )}
    </div>
  );
};

export default LiveMap;
