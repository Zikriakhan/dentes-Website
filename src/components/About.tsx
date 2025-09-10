import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Award, Users, Clock } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid lg:grid-cols-2 gap-16 items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <motion.h2 
                className="text-sm font-semibold text-blue-600 uppercase tracking-wide"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                About Dr. Dante
              </motion.h2>
              <motion.h3 
                className="text-4xl font-bold text-gray-900"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Exceptional Dental Care with a Personal Touch
              </motion.h3>
              <motion.p 
                className="text-lg text-gray-600 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                With over 15 years of experience in advanced dental care, Dr. Dante 
                combines cutting-edge technology with compassionate patient care. 
                Our mission is to provide the highest quality dental treatments in a 
                comfortable, welcoming environment.
              </motion.p>
            </motion.div>

            {/* Values */}
            <motion.div 
              className="grid sm:grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              {[
                {
                  icon: Heart,
                  title: 'Patient-Centered Care',
                  description: 'Your comfort and satisfaction are our top priorities'
                },
                {
                  icon: Award,
                  title: 'Excellence in Service',
                  description: 'Award-winning dental care with proven results'
                },
                {
                  icon: Users,
                  title: 'Expert Team',
                  description: 'Highly trained professionals dedicated to your health'
                },
                {
                  icon: Clock,
                  title: 'Convenient Hours',
                  description: 'Flexible scheduling to fit your busy lifestyle'
                }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  className="space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div className="flex items-center space-x-3">
                    <motion.div 
                      className="bg-blue-100 p-2 rounded-lg"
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
                      <item.icon className="h-6 w-6 text-blue-600" />
                      </motion.div>
                    </motion.div>
                    <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  </div>
                  <p className="text-gray-600 pl-11">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Qualifications */}
            <motion.div 
              className="bg-blue-50 p-6 rounded-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.2 }}
              whileHover={{ 
                backgroundColor: "#dbeafe",
                scale: 1.02
              }}
            >
              <h4 className="font-semibold text-gray-900 mb-4">Qualifications & Certifications</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Doctor of Dental Surgery (DDS) - Harvard School of Dental Medicine</li>
                <li>• Board Certified in Oral and Maxillofacial Surgery</li>
                <li>• Member of American Dental Association (ADA)</li>
                <li>• Advanced Training in Cosmetic and Restorative Dentistry</li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div 
              className="aspect-w-3 aspect-h-4 rounded-2xl overflow-hidden shadow-xl"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <img
                src="https://images.pexels.com/photos/6627613/pexels-photo-6627613.jpeg"
                alt="Dr. Dante with patient"
                className="w-full h-full object-cover"
              />
            </motion.div>
            {/* Achievement Badge */}
            <motion.div 
              className="absolute top-6 left-6 bg-white p-4 rounded-xl shadow-lg"
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 500, delay: 0.8 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <div className="text-center">
                <motion.div 
                  className="text-3xl font-bold text-blue-600"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 600, delay: 1.0 }}
                >
                  15+
                </motion.div>
                <div className="text-sm text-gray-600">Years of Excellence</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}