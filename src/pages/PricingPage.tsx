import React, { useState } from 'react';
import { Check, X, Star, Users, Car, Building } from 'lucide-react';

const PricingPage: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Starter',
      icon: <Car className="w-8 h-8 text-primary-600" />,
      description: 'Perfect for small fleets and individual vehicle owners',
      monthlyPrice: 29,
      yearlyPrice: 290,
      vehicleLimit: '1-5 vehicles',
      features: [
        'Real-time GPS tracking',
        'Basic reporting',
        'Mobile app access',
        'Email alerts',
        'Route history (30 days)',
        'Standard support'
      ],
      notIncluded: [
        'Advanced analytics',
        'Driver behavior monitoring',
        'API access',
        'Custom integrations'
      ],
      popular: false,
      cta: 'Start Free Trial'
    },
    {
      name: 'Professional',
      icon: <Users className="w-8 h-8 text-secondary-600" />,
      description: 'Ideal for growing businesses with medium-sized fleets',
      monthlyPrice: 49,
      yearlyPrice: 490,
      vehicleLimit: '6-25 vehicles',
      features: [
        'Everything in Starter',
        'Advanced analytics & reports',
        'Driver behavior monitoring',
        'Fuel management',
        'Maintenance scheduling',
        'Geofencing',
        'Custom alerts',
        'Priority support',
        'Route history (1 year)'
      ],
      notIncluded: [
        'API access',
        'White-label solution',
        'Dedicated account manager'
      ],
      popular: true,
      cta: 'Start Free Trial'
    },
    {
      name: 'Enterprise',
      icon: <Building className="w-8 h-8 text-accent-600" />,
      description: 'Comprehensive solution for large fleets and enterprises',
      monthlyPrice: 99,
      yearlyPrice: 990,
      vehicleLimit: '26+ vehicles',
      features: [
        'Everything in Professional',
        'API access & integrations',
        'White-label solution',
        'Advanced security features',
        'Custom dashboards',
        'Dedicated account manager',
        'SLA guarantee',
        '24/7 phone support',
        'Unlimited route history',
        'Custom training sessions'
      ],
      notIncluded: [],
      popular: false,
      cta: 'Contact Sales'
    }
  ];

  const addOns = [
    {
      name: 'Dashcam Integration',
      price: 15,
      description: 'Connect and manage dashcam footage with AI-powered incident detection'
    },
    {
      name: 'Advanced Driver Coaching',
      price: 10,
      description: 'Personalized driver coaching with gamification and performance tracking'
    },
    {
      name: 'Cargo Monitoring',
      price: 20,
      description: 'Temperature, humidity, and door sensors for cargo protection'
    },
    {
      name: 'ELD Compliance',
      price: 25,
      description: 'Electronic Logging Device compliance for DOT regulations'
    }
  ];

  const getPrice = (plan: typeof plans[0]) => {
    return billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
  };

  const getSavings = (plan: typeof plans[0]) => {
    const monthlyCost = plan.monthlyPrice * 12;
    const yearlyCost = plan.yearlyPrice;
    return monthlyCost - yearlyCost;
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Choose the perfect plan for your fleet size and needs. All plans include a 30-day free trial.
            </p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className={`text-lg ${billingCycle === 'monthly' ? 'text-white' : 'text-primary-200'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-500 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-lg ${billingCycle === 'yearly' ? 'text-white' : 'text-primary-200'}`}>
                Yearly
              </span>
              {billingCycle === 'yearly' && (
                <span className="bg-secondary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Save up to 20%
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                  plan.popular ? 'ring-2 ring-secondary-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-secondary-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className="flex justify-center mb-4">
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-2">{plan.name}</h3>
                  <p className="text-neutral-600 mb-6">{plan.description}</p>
                  
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-neutral-900">
                      ${getPrice(plan)}
                    </span>
                    <span className="text-neutral-600">
                      /{billingCycle === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>
                  
                  {billingCycle === 'yearly' && (
                    <p className="text-secondary-600 text-sm font-medium">
                      Save ${getSavings(plan)} per year
                    </p>
                  )}
                  
                  <p className="text-neutral-600 text-sm mt-2">{plan.vehicleLimit}</p>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-secondary-600 flex-shrink-0" />
                      <span className="text-neutral-700">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3 opacity-50">
                      <X className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                      <span className="text-neutral-500">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-secondary-600 hover:bg-secondary-700 text-white'
                      : 'bg-primary-600 hover:bg-primary-700 text-white'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Optional Add-ons
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Enhance your fleet management with these specialized features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {addOns.map((addon, index) => (
              <div key={index} className="bg-neutral-50 rounded-xl p-6 hover:bg-white hover:shadow-lg transition-all">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-neutral-900">{addon.name}</h3>
                  <span className="text-2xl font-bold text-primary-600">
                    ${addon.price}<span className="text-sm text-neutral-600">/month</span>
                  </span>
                </div>
                <p className="text-neutral-600">{addon.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Is there a setup fee?
              </h3>
              <p className="text-neutral-600">
                No, there are no setup fees. You only pay for your monthly or yearly subscription and any optional add-ons you choose.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Can I change plans anytime?
              </h3>
              <p className="text-neutral-600">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                What happens after the free trial?
              </h3>
              <p className="text-neutral-600">
                After your 30-day free trial, you'll be automatically enrolled in your selected plan. You can cancel anytime during the trial with no charges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-secondary-600 to-secondary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-secondary-100 mb-8">
            Join thousands of businesses that trust LiveTrack for their fleet management needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-secondary-700 px-8 py-3 rounded-lg font-semibold hover:bg-neutral-50 transition-colors">
              Start Free Trial
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-secondary-700 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
