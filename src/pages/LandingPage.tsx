import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Shield, 
  Clock, 
  BarChart3, 
  Users, 
  Car, 
  Smartphone,
  Globe,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: <MapPin className="w-8 h-8 text-primary-600" />,
      title: "Real-time GPS Tracking",
      description: "Track your vehicles in real-time with precise GPS coordinates and live location updates."
    },
    {
      icon: <Shield className="w-8 h-8 text-primary-600" />,
      title: "Advanced Security",
      description: "Secure your fleet with geofencing, theft alerts, and unauthorized usage notifications."
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-primary-600" />,
      title: "Analytics & Reports",
      description: "Comprehensive analytics on fuel consumption, driver behavior, and vehicle performance."
    },
    {
      icon: <Clock className="w-8 h-8 text-primary-600" />,
      title: "Route Optimization",
      description: "Optimize routes for efficiency, reduce fuel costs, and improve delivery times."
    },
    {
      icon: <Users className="w-8 h-8 text-primary-600" />,
      title: "Driver Management",
      description: "Monitor driver behavior, track working hours, and ensure compliance with regulations."
    },
    {
      icon: <Smartphone className="w-8 h-8 text-primary-600" />,
      title: "Mobile App",
      description: "Access your fleet data anywhere with our mobile app for iOS and Android."
    }
  ];

  const benefits = [
    "Reduce fuel costs by up to 25%",
    "Improve vehicle utilization",
    "Enhance customer service",
    "Ensure driver safety",
    "Comply with regulations",
    "24/7 monitoring and support"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
              Track Your Fleet
              <span className="block text-secondary-400">In Real-Time</span>
            </h1>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto animate-slide-up">
              Advanced GPS tracking solution for modern businesses. Monitor, manage, and optimize your vehicle fleet with our comprehensive tracking system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link 
                to="/signup" 
                className="bg-secondary-500 hover:bg-secondary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/demo" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary-700 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
              >
                Watch Demo
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-secondary-400 rounded-full opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary-400 rounded-full opacity-20 animate-pulse-slow"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-accent-400 rounded-full opacity-20 animate-pulse-slow"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Powerful Features for Fleet Management
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to manage your vehicle fleet efficiently and effectively
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">{feature.title}</h3>
                <p className="text-neutral-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                Why Choose LiveTrack?
              </h2>
              <p className="text-xl text-neutral-600 mb-8">
                Join thousands of businesses that trust LiveTrack to manage their vehicle fleets efficiently and cost-effectively.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-secondary-500 flex-shrink-0" />
                    <span className="text-neutral-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Global Coverage</h3>
                    <p className="text-primary-100">Track vehicles worldwide</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-secondary-400">99.9%</div>
                    <div className="text-primary-100">Uptime</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-secondary-400">24/7</div>
                    <div className="text-primary-100">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Fleet Management?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Start your free trial today and see the difference LiveTrack can make for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/signup" 
              className="bg-secondary-500 hover:bg-secondary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
            >
              Start Free Trial
            </Link>
            <Link 
              to="/contact" 
              className="border-2 border-white text-white hover:bg-white hover:text-primary-700 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
