import React from 'react';
import { motion } from 'framer-motion';
import { 
  Smile, 
  Shield, 
  Sparkles, 
  Stethoscope, 
  Zap, 
  Heart,
  Clock,
  DollarSign
} from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Stethoscope,
      title: 'General Dentistry',
      description: 'Comprehensive dental care including cleanings, fillings, and preventive treatments.',
      duration: '45-60 min',
      price: 'From $150',
      features: ['Dental Cleaning', 'Cavity Filling', 'Oral Examination', 'X-rays']
    },
    {
      icon: Sparkles,
      title: 'Teeth Whitening',
      description: 'Professional whitening treatments for a brighter, more confident smile.',
      duration: '60-90 min',
      price: 'From $400',
      features: ['In-office Whitening', 'Take-home Kits', 'Custom Trays', 'Touch-up Sessions']
    },
    {
      icon: Smile,
      title: 'Cosmetic Dentistry',
      description: 'Enhance your smile with veneers, crowns, and aesthetic treatments.',
      duration: '90-120 min',
      price: 'From $800',
      features: ['Porcelain Veneers', 'Dental Crowns', 'Bonding', 'Smile Makeover']
    },
    {
      icon: Shield,
      title: 'Dental Implants',
      description: 'Permanent tooth replacement solutions for missing or damaged teeth.',
      duration: '2-3 hours',
      price: 'From $2,500',
      features: ['Single Implants', 'Multiple Implants', 'All-on-4', 'Bone Grafting']
    },
    {
      icon: Heart,
      title: 'Orthodontics',
      description: 'Straighten your teeth with traditional braces or clear aligners.',
      duration: '12-24 months',
      price: 'From $3,000',
      features: ['Metal Braces', 'Clear Aligners', 'Retainers', 'Progress Monitoring']
    },
    {
      icon: Zap,
      title: 'Emergency Care',
      description: '24/7 emergency dental services for urgent dental problems.',
      duration: '30-60 min',
      price: 'From $200',
      features: ['Pain Relief', 'Tooth Repair', 'Infection Treatment', 'Same-day Service']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Our Services
          </motion.h2>
          <motion.h3 
            className="text-4xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Comprehensive Dental Care Solutions
          </motion.h3>
          <motion.p 
            className="text-lg text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            From routine cleanings to advanced procedures, we offer a full range of dental services 
            to keep your smile healthy and beautiful.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 group cursor-pointer focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -8, 
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              tabIndex={0}
            >
              {/* Icon */}
              <div className="mb-6">
                <motion.div 
                  className="bg-blue-100 p-4 rounded-2xl w-fit"
                  whileHover={{ 
                    backgroundColor: "#2563eb",
                    scale: 1.1,
                    rotate: 5
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <motion.div
                    whileHover={{ color: "#ffffff" }}
                    transition={{ duration: 0.2 }}
                  >
                    <service.icon className="h-8 w-8 text-blue-600" />
                  </motion.div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-gray-900">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>

                {/* Service Details */}
                <div className="flex items-center justify-between text-sm text-gray-500 py-4 border-t border-gray-100">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <DollarSign className="h-4 w-4" />
                    <span>{service.price}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button 
                  className="w-full mt-6 bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-semibold focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50"
                  whileHover={{ 
                    backgroundColor: "#2563eb", 
                    color: "#ffffff",
                    scale: 1.02
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.p 
            className="text-gray-600 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            Not sure which service is right for you? Schedule a consultation with Dr. Dante.
          </motion.p>
          <motion.button 
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, delay: 1.0 }}
            whileHover={{ 
              scale: 1.05, 
              backgroundColor: "#1d4ed8",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            Schedule Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}