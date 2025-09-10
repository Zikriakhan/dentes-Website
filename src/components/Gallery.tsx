import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function Gallery() {
  const [currentImage, setCurrentImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const galleryImages = [
    {
      src: 'https://images.pexels.com/photos/3779709/pexels-photo-3779709.jpeg',
      alt: 'Modern dental clinic interior',
      category: 'Clinic'
    },
    {
      src: 'https://images.pexels.com/photos/6627613/pexels-photo-6627613.jpeg',
      alt: 'Dr. Dante with patient',
      category: 'Team'
    },
    {
      src: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg',
      alt: 'Advanced dental equipment',
      category: 'Equipment'
    },
    {
      src: 'https://images.pexels.com/photos/3845808/pexels-photo-3845808.jpeg',
      alt: 'Dental treatment room',
      category: 'Clinic'
    },
    {
      src: 'https://images.pexels.com/photos/5887899/pexels-photo-5887899.jpeg',
      alt: 'Smile transformation result',
      category: 'Results'
    },
    {
      src: 'https://images.pexels.com/photos/6627519/pexels-photo-6627519.jpeg',
      alt: 'Dental consultation',
      category: 'Team'
    }
  ];

  const openModal = (index: number) => {
    setCurrentImage(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const categories = ['All', 'Clinic', 'Team', 'Equipment', 'Results'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-4">
            Gallery
          </h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-6">
            See Our Clinic & Results
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Take a virtual tour of our modern clinic and see the beautiful smile transformations we've achieved for our patients.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 aspect-w-4 aspect-h-3"
              onClick={() => openModal(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-full">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white bg-opacity-90 backdrop-blur-sm p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm font-medium text-gray-900">{image.alt}</p>
                  <span className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded-full mt-1">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={galleryImages[currentImage].src}
                alt={galleryImages[currentImage].alt}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-all duration-200"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-all duration-200"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-all duration-200"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Image Info */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <div className="bg-white bg-opacity-90 backdrop-blur-sm p-4 rounded-lg">
                  <p className="text-gray-900 font-medium">{galleryImages[currentImage].alt}</p>
                  <span className="inline-block bg-blue-600 text-white text-sm px-3 py-1 rounded-full mt-2">
                    {galleryImages[currentImage].category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}