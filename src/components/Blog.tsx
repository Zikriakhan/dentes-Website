import React from 'react';
import { Calendar, User, ArrowRight, Heart, Smile, Shield } from 'lucide-react';

export function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "5 Essential Tips for Maintaining Healthy Teeth at Home",
      excerpt: "Learn the daily habits that can make a significant difference in your oral health and prevent common dental problems.",
      image: "https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg",
      date: "March 15, 2024",
      author: "Dr. Dante",
      category: "Oral Health",
      icon: Heart,
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "The Complete Guide to Teeth Whitening Options",
      excerpt: "Explore different teeth whitening methods, their effectiveness, and which option might be right for your lifestyle.",
      image: "https://images.pexels.com/photos/3779711/pexels-photo-3779711.jpeg",
      date: "March 10, 2024",
      author: "Dr. Dante",
      category: "Cosmetic Dentistry",
      icon: Smile,
      readTime: "8 min read"
    },
    {
      id: 3,
      title: "Dental Implants vs. Dentures: Making the Right Choice",
      excerpt: "A comprehensive comparison to help you understand which tooth replacement option is best suited for your needs.",
      image: "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg",
      date: "March 5, 2024",
      author: "Dr. Dante",
      category: "Restorative Dentistry",
      icon: Shield,
      readTime: "10 min read"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-4">
            Dental Health Blog
          </h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-6">
            Latest Health Tips & Insights
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Stay informed about the latest in dental care with our expert tips, 
            treatment insights, and oral health advice from Dr. Dante and our team.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
            >
              {/* Image */}
              <div className="relative aspect-w-16 aspect-h-9 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-white bg-opacity-90 backdrop-blur-sm p-2 rounded-lg">
                    <post.icon className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Meta */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <span>{post.readTime}</span>
                </div>

                {/* Title */}
                <h4 className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                  {post.title}
                </h4>

                {/* Excerpt */}
                <p className="text-gray-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Author & Read More */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-blue-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{post.author}</span>
                  </div>
                  <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors duration-200 font-medium">
                    <span className="text-sm">Read More</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-3xl p-8 md:p-12 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <h4 className="text-3xl font-bold mb-4">Stay Updated with Dental Health Tips</h4>
            <p className="text-xl opacity-90 mb-8">
              Subscribe to our newsletter and receive the latest oral health tips, 
              treatment updates, and exclusive offers directly in your inbox.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
                required
              />
              <button
                type="submit"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Subscribe
              </button>
            </form>
            
            <p className="text-sm opacity-75 mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}