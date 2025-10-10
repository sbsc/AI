import React from 'react';
import { 
  MapPin, 
  Shield, 
  Clock, 
  BarChart3, 
  Users, 
  Smartphone,
  Globe,
  AlertTriangle,
  Route,
  Fuel,
  Camera,
  Bell,
  CheckCircle
} from 'lucide-react';

const FeaturesPage: React.FC = () => {
  const mainFeatures = [
    {
      icon: <MapPin className="w-12 h-12 text-primary-600" />,
      title: "Real-time GPS Tracking",
      description: "Track your entire fleet in real-time with precise GPS coordinates, live location updates, and historical route data.",
      benefits: [
        "Accurate location tracking within 3 meters",
        "Real-time updates every 10 seconds",
        "Historical route playback",
        "Geofencing capabilities"
      ]
    },
    {
      icon: <Shield className="w-12 h-12 text-primary-600" />,
      title: "Advanced Security",
      description: "Comprehensive security features to protect your vehicles and cargo from theft and unauthorized usage.",
      benefits: [
        "Theft alerts and notifications",
        "Unauthorized usage detection",
        "Remote vehicle immobilization",
        "Panic button integration"
      ]
    },
    {
      icon: <BarChart3 className="w-12 h-12 text-primary-600" />,
      title: "Analytics & Reports",
      description: "Detailed analytics and customizable reports to optimize your fleet operations and reduce costs.",
      benefits: [
        "Fuel consumption analysis",
        "Driver behavior scoring",
        "Vehicle performance metrics",
        "Custom report generation"
      ]
    },
    {
      icon: <Route className="w-12 h-12 text-primary-600" />,
      title: "Route Optimization",
      description: "AI-powered route optimization to reduce fuel costs, improve delivery times, and increase efficiency.",
      benefits: [
        "Intelligent route planning",
        "Traffic-aware routing",
        "Multi-stop optimization",
        "Delivery time predictions"
      ]
    },
    {
      icon: <Users className="w-12 h-12 text-primary-600" />,
      title: "Driver Management",
      description: "Comprehensive driver monitoring and management tools to ensure safety and compliance.",
      benefits: [
        "Driver behavior monitoring",
        "Hours of service tracking",
        "Performance scorecards",
        "Training recommendations"
      ]
    },
    {
      icon: <Smartphone className="w-12 h-12 text-primary-600" />,
      title: "Mobile Applications",
      description: "Native mobile apps for iOS and Android to manage your fleet on the go.",
      benefits: [
        "Real-time fleet monitoring",
        "Push notifications",
        "Offline map access",
        "Driver communication tools"
      ]
    }
  ];

  const additionalFeatures = [
    {
      icon: <Fuel className="w-8 h-8 text-secondary-600" />,
      title: "Fuel Management",
      description: "Monitor fuel consumption, detect fuel theft, and optimize fuel efficiency across your fleet."
    },
    {
      icon: <Camera className="w-8 h-8 text-secondary-600" />,
      title: "Dashcam Integration",
      description: "Integrate with dashcams for video evidence, driver coaching, and incident investigation."
    },
    {
      icon: <Bell className="w-8 h-8 text-secondary-600" />,
      title: "Smart Alerts",
      description: "Customizable alerts for speeding, harsh driving, maintenance schedules, and more."
    },
    {
      icon: <Globe className="w-8 h-8 text-secondary-600" />,
      title: "Global Coverage",
      description: "Track vehicles worldwide with our global satellite network and local cellular coverage."
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-secondary-600" />,
      title: "Emergency Response",
      description: "Automatic crash detection, emergency alerts, and rapid response coordination."
    },
    {
      icon: <Clock className="w-8 h-8 text-secondary-600" />,
      title: "Maintenance Scheduling",
      description: "Automated maintenance reminders based on mileage, engine hours, and time intervals."
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Powerful Fleet Tracking Features
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Discover how LiveTrack's comprehensive feature set can transform your fleet operations
              and drive your business forward.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Core Features
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to manage, monitor, and optimize your fleet operations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {mainFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 p-3 bg-primary-50 rounded-xl">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-neutral-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-neutral-600 mb-6">
                      {feature.description}
                    </p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-secondary-600 flex-shrink-0" />
                          <span className="text-neutral-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Additional Capabilities
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Extended features to enhance your fleet management experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="bg-neutral-50 rounded-xl p-6 hover:bg-white hover:shadow-lg transition-all">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-2 bg-secondary-50 rounded-lg">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-neutral-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-secondary-600 to-secondary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Fleet?
          </h2>
          <p className="text-xl text-secondary-100 mb-8">
            Start your free trial today and experience the power of LiveTrack's comprehensive fleet management platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-secondary-700 px-8 py-3 rounded-lg font-semibold hover:bg-neutral-50 transition-colors">
              Start Free Trial
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-secondary-700 transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;
