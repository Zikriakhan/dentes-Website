import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Dr. Dante transformed my smile completely! The teeth whitening procedure was painless and the results exceeded my expectations. The staff is incredibly friendly and professional.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      treatment: 'Teeth Whitening & Veneers'
    },
    {
      name: 'Michael Chen',
      rating: 5,
      text: 'I was terrified of dentists until I met Dr. Dante. His gentle approach and clear explanations made me feel comfortable throughout my dental implant procedure. Highly recommended!',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
      treatment: 'Dental Implants'
    },
    {
      name: 'Emily Rodriguez',
      rating: 5,
      text: 'The best dental experience I\'ve ever had! Dr. Dante and his team are amazing. My routine cleaning was thorough and they caught a small cavity early. Great preventive care!',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
      treatment: 'General Dentistry'
    },
    {
      name: 'David Thompson',
      rating: 5,
      text: 'Emergency dental care at its finest! I had a severe toothache on a weekend and Dr. Dante saw me immediately. Pain-free within an hour. Thank you for the excellent care!',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      treatment: 'Emergency Care'
    },
    {
      name: 'Lisa Wang',
      rating: 5,
      text: 'My orthodontic treatment with clear aligners was fantastic. Dr. Dante explained everything clearly and the results are perfect. My confidence has improved so much!',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      treatment: 'Orthodontics'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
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
            Patient Reviews
          </motion.h2>
          <motion.h3 
            className="text-4xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            What Our Patients Say
          </motion.h3>
          <motion.p 
            className="text-lg text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Don't just take our word for it. Here's what our satisfied patients have to say about their experience with Dr. Dante and our team.
          </motion.p>
        </motion.div>

        {/* Testimonial Slider */}
        <motion.div 
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.div 
            className="bg-white rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden"
            whileHover={{ boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
            transition={{ duration: 0.3 }}
          >
            {/* Quote Icon */}
            <motion.div 
              className="absolute top-6 right-6 text-blue-100"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Quote className="h-16 w-16" />
            </motion.div>

            {/* Current Testimonial */}
            <div className="relative z-10">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentSlide}
                  className="flex flex-col md:flex-row items-center gap-8"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                >
                {/* Patient Image */}
                  <motion.div 
                    className="flex-shrink-0"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg">
                    <img
                      src={testimonials[currentSlide].image}
                      alt={testimonials[currentSlide].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  </motion.div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  {/* Stars */}
                    <motion.div 
                      className="flex justify-center md:justify-start space-x-1 mb-4"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                    {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
                        >
                          <Star className="h-5 w-5 text-yellow-400 fill-current" />
                        </motion.div>
                    ))}
                    </motion.div>

                  {/* Quote */}
                    <motion.blockquote 
                      className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                    >
                    "{testimonials[currentSlide].text}"
                    </motion.blockquote>

                  {/* Patient Info */}
                    <motion.div 
                      className="space-y-1"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                    >
                      <div className="font-bold text-gray-900 text-lg">
                      {testimonials[currentSlide].name}
                    </div>
                    <div className="text-blue-600 font-medium">
                      {testimonials[currentSlide].treatment}
                    </div>
                    </motion.div>
                </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8">
              <motion.button
                onClick={prevSlide}
                className="bg-blue-100 text-blue-600 p-3 rounded-full focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50"
                whileHover={{ 
                  backgroundColor: "#dbeafe", 
                  scale: 1.1 
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <ChevronLeft className="h-6 w-6" />
              </motion.button>

              {/* Slide Indicators */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className="focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50 rounded-full"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <motion.div
                      className={`h-3 rounded-full transition-all duration-200 ${
                        index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                      animate={{ 
                        width: index === currentSlide ? 32 : 12 
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    />
                  </motion.button>
                ))}
              </div>

              <motion.button
                onClick={nextSlide}
                className="bg-blue-100 text-blue-600 p-3 rounded-full focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50"
                whileHover={{ 
                  backgroundColor: "#dbeafe", 
                  scale: 1.1 
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <ChevronRight className="h-6 w-6" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {[
            { number: '5000+', label: 'Happy Patients' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '99%', label: 'Satisfaction Rate' },
            { number: '15+', label: 'Years Experience' }
          ].map((stat, index) => (
            <motion.div 
              key={index} 
              className="bg-white p-6 rounded-2xl shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              whileHover={{ 
                y: -5, 
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" 
              }}
            >
              <motion.div 
                className="text-3xl font-bold text-blue-600 mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 500, delay: 1.0 + index * 0.1 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}