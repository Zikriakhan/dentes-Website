import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Heart,
  ArrowUp
} from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white relative">
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
      >
        <ArrowUp className="h-6 w-6" />
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="text-3xl font-bold text-white">
                Dante<span className="text-teal-400">Dental</span>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Experience exceptional dental care with Dr. Dante and our expert team. 
              We combine advanced technology with personalized care to give you the 
              healthy, beautiful smile you deserve.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">info@dantedental.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">123 Health Street, City, State 12345</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', id: 'home' },
                { name: 'About Dr. Dante', id: 'about' },
                { name: 'Our Services', id: 'services' },
                { name: 'Patient Gallery', id: 'gallery' },
                { name: 'Patient Reviews', id: 'testimonials' },
                { name: 'Book Appointment', id: 'booking' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {[
                'General Dentistry',
                'Teeth Whitening',
                'Cosmetic Dentistry',
                'Dental Implants',
                'Orthodontics',
                'Emergency Care'
              ].map((service) => (
                <li key={service}>
                  <span className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Office Hours */}
        <div className="bg-gray-800 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-3">
              <Clock className="h-6 w-6 text-blue-400" />
              <span className="text-lg font-semibold">Office Hours</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-gray-400">Mon-Fri</div>
                <div className="font-medium">8:00 AM - 6:00 PM</div>
              </div>
              <div>
                <div className="text-gray-400">Saturday</div>
                <div className="font-medium">9:00 AM - 4:00 PM</div>
              </div>
              <div>
                <div className="text-gray-400">Sunday</div>
                <div className="font-medium">Closed</div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media & Newsletter */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-8">
          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-center lg:text-left">Follow Us</h4>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, color: 'hover:text-blue-500' },
                { icon: Instagram, color: 'hover:text-pink-500' },
                { icon: Twitter, color: 'hover:text-blue-400' },
                { icon: Youtube, color: 'hover:text-red-500' }
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className={`text-gray-400 ${social.color} transition-colors duration-200 p-3 bg-gray-800 rounded-full hover:bg-gray-700`}
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          {/* Emergency Notice */}
          <div className="bg-red-900 bg-opacity-50 border border-red-700 rounded-2xl p-4 max-w-md">
            <div className="flex items-center space-x-3">
              <div className="bg-red-600 p-2 rounded-lg">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-red-100">Dental Emergency?</div>
                <div className="text-sm text-red-200">Call us 24/7: +1 (555) 123-4567</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-gray-400">
              <span>© 2024 Dante Dental. All rights reserved.</span>
              <span className="hidden sm:inline">|</span>
              <div className="flex items-center space-x-1">
                <span className="hidden sm:inline">Made with</span>
                <Heart className="h-4 w-4 text-red-500 fill-current" />
                <span className="hidden sm:inline">for your smile</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                HIPAA Notice
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}