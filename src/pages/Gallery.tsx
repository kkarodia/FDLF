import React, { useState } from 'react';

const Gallery: React.FC = () => {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&h=800&fit=crop',
      title: 'Classic Rose Bouquet',
      category: 'Weddings',
    },
    {
      url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=400&fit=crop',
      title: 'Wildflower Arrangement',
      category: 'Seasonal',
    },
    {
      url: 'https://images.unsplash.com/photo-1487070183336-b863922373d4?w=600&h=600&fit=crop',
      title: 'Peony Paradise',
      category: 'Luxury',
    },
    {
      url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&h=800&fit=crop',
      title: 'Garden Fresh Mix',
      category: 'Casual',
    },
    {
      url: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=600&h=400&fit=crop',
      title: 'Rustic Charm',
      category: 'Events',
    },
    {
      url: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600&h=800&fit=crop',
      title: 'Tropical Vibes',
      category: 'Exotic',
    },
    {
      url: 'https://images.unsplash.com/photo-1491815216042-94827c915797?w=600&h=600&fit=crop',
      title: 'Pastel Dreams',
      category: 'Romance',
    },
    {
      url: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&h=400&fit=crop',
      title: 'Sunflower Joy',
      category: 'Cheerful',
    },
    {
      url: 'https://images.unsplash.com/photo-1542919246428-50fc14c5b6e7?w=600&h=800&fit=crop',
      title: 'Elegant White',
      category: 'Minimalist',
    },
  ];

  const [filter, setFilter] = useState('All');
  const categories = [
    'All',
    'Weddings',
    'Seasonal',
    'Luxury',
    'Casual',
    'Events',
    'Exotic',
    'Romance',
    'Cheerful',
    'Minimalist',
  ];

  const filteredImages = images.filter((img) => filter === 'All' || img.category === filter);

  return (
    <div>
      {/* Hero Section */}
      <div className="pt-32 pb-16 px-6 md:px-12 bg-darkGreen text-center">
        <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl text-cream mb-6 font-normal">
          Our Gallery
        </h1>
        <p className="text-lg md:text-xl text-cream/70 max-w-3xl mx-auto mb-12 leading-relaxed">
          Explore our collection of beautiful floral arrangements and designs. Each piece tells a
          unique story of elegance and artistry.
        </p>

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-3 border text-sm tracking-wider transition-all duration-300 ${
                filter === cat
                  ? 'bg-terracotta text-white border-terracotta'
                  : 'bg-transparent text-cream border-cream/30 hover:bg-terracotta hover:text-white hover:border-terracotta hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="pb-24 px-6 md:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[300px]">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className={`relative overflow-hidden bg-charcoal cursor-pointer group ${
                  (index % 7 === 0 || index % 7 === 3) ? 'md:row-span-2' : ''
                }`}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-all duration-600 group-hover:scale-110 group-hover:opacity-70"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                  <h3 className="font-cormorant text-2xl md:text-3xl mb-2">{image.title}</h3>
                  <span className="text-sm opacity-90 text-terracotta">{image.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;