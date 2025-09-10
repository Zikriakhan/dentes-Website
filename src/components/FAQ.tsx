import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "What should I bring to my first appointment?",
      answer: "Please bring a valid ID, your insurance card (if applicable), a list of current medications, and any previous dental records or X-rays. If you're experiencing pain, please let us know when scheduling so we can prioritize your appointment."
    },
    {
      question: "Do you accept walk-ins or do I need an appointment?",
      answer: "We primarily work by appointment to ensure we can give each patient the time and attention they deserve. However, we do accommodate dental emergencies and will make every effort to see you the same day if you're experiencing severe pain or trauma."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, credit cards (Visa, MasterCard, American Express), and most dental insurance plans. We also offer flexible payment plans and financing options through CareCredit to make dental care more accessible."
    },
    {
      question: "How often should I have a dental cleaning?",
      answer: "Most patients should have a professional cleaning every 6 months. However, some patients with gum disease or other oral health issues may need more frequent cleanings every 3-4 months. Dr. Dante will recommend the best schedule based on your individual needs."
    },
    {
      question: "Are your procedures painful?",
      answer: "We prioritize patient comfort and use modern pain management techniques. Most procedures involve little to no discomfort. We offer various sedation options for anxious patients and always ensure you're completely numb before any procedure begins."
    },
    {
      question: "What is your cancellation policy?",
      answer: "We require 24-hour notice for appointment cancellations or rescheduling. Same-day cancellations may result in a fee. We understand emergencies happen, so please call us as soon as possible if you need to change your appointment."
    },
    {
      question: "Do you offer teeth whitening services?",
      answer: "Yes! We offer both in-office professional whitening treatments and take-home whitening kits. Our in-office treatment can brighten your smile up to 8 shades in just one visit, while our custom take-home trays provide gradual whitening over 2-3 weeks."
    },
    {
      question: "How long do dental implants last?",
      answer: "With proper care and maintenance, dental implants can last 20-30 years or even a lifetime. Success depends on factors like oral hygiene, regular dental visits, not smoking, and overall health. Dr. Dante will discuss the best options for your specific situation."
    },
    {
      question: "What makes your practice different from other dental offices?",
      answer: "Our practice focuses on personalized care, advanced technology, and patient comfort. Dr. Dante takes time to explain procedures, we use the latest dental technology for better outcomes, and our team creates a welcoming, anxiety-free environment. We also offer same-day emergency appointments."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
            FAQ
          </motion.h2>
          <motion.h3 
            className="text-4xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Frequently Asked Questions
          </motion.h3>
          <motion.p 
            className="text-lg text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Find answers to common questions about our dental services, policies, and procedures. 
            Don't see your question? Feel free to contact us directly.
          </motion.p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-2xl shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                y: -2
              }}
            >
              <motion.button
                onClick={() => toggleItem(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50 rounded-2xl"
                whileHover={{ backgroundColor: "#f9fafb" }}
                transition={{ duration: 0.2 }}
              >
                <h4 className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </h4>
                <motion.div 
                  className="flex-shrink-0"
                  animate={{ rotate: openItems.includes(index) ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {openItems.includes(index) ? (
                    <Minus className="h-6 w-6 text-blue-600" />
                  ) : (
                    <Plus className="h-6 w-6 text-blue-600" />
                  )}
                </motion.div>
              </motion.button>
              
              <AnimatePresence>
                {openItems.includes(index) && (
                  <motion.div 
                    className="px-8 pb-6"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                  <div className="border-t border-gray-200 pt-6">
                      <motion.p 
                        className="text-gray-600 leading-relaxed"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                      {faq.answer}
                      </motion.p>
                  </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact CTA */}
        <motion.div 
          className="text-center mt-16 bg-blue-50 rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          whileHover={{ 
            backgroundColor: "#dbeafe",
            scale: 1.02
          }}
        >
          <motion.h4 
            className="text-2xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            Still have questions?
          </motion.h4>
          <motion.p 
            className="text-gray-600 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            Our friendly team is here to help. Contact us for more information or to schedule a consultation.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <a
              href="tel:+15551234567"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50"
            >
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Call Us Now
              </motion.span>
            </a>
            <motion.button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50"
              whileHover={{ 
                backgroundColor: "#2563eb", 
                color: "#ffffff",
                scale: 1.02
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Send Message
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}