import React from 'react';
import { User, ChevronRight } from 'lucide-react';

const Blog: React.FC = () => {
  const posts = [
    {
      title: 'The Art of Seasonal Flower Arrangements',
      date: 'January 15, 2026',
      author: 'Sarah Mitchell',
      excerpt:
        "Discover how to create stunning bouquets that celebrate each season's unique blooms and colors. From spring tulips to winter evergreens...",
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=500&fit=crop',
      category: 'Tips & Tricks',
    },
    {
      title: 'Wedding Flower Trends for 2026',
      date: 'January 10, 2026',
      author: 'Emily Chen',
      excerpt:
        'Explore the latest trends in wedding florals, from sustainable choices to bold color palettes that are dominating ceremonies this year...',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=500&fit=crop',
      category: 'Weddings',
    },
    {
      title: 'How to Care for Your Fresh Bouquet',
      date: 'January 5, 2026',
      author: 'Michael Torres',
      excerpt:
        'Simple tips to extend the life of your fresh flowers. Learn about water temperatures, stem cutting techniques, and placement strategies...',
      image: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=800&h=500&fit=crop',
      category: 'Care Guide',
    },
    {
      title: 'The Language of Flowers: What Your Bouquet Says',
      date: 'December 28, 2025',
      author: 'Sarah Mitchell',
      excerpt:
        'Every flower carries meaning. Discover the hidden messages behind roses, lilies, orchids, and more in this comprehensive guide...',
      image: 'https://images.unsplash.com/photo-1487070183336-b863922373d4?w=800&h=500&fit=crop',
      category: 'History',
    },
    {
      title: 'Sustainable Floristry: Our Commitment to the Planet',
      date: 'December 20, 2025',
      author: 'Emily Chen',
      excerpt:
        'Learn about our eco-friendly practices, from locally-sourced flowers to biodegradable packaging and zero-waste initiatives...',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=500&fit=crop',
      category: 'Sustainability',
    },
    {
      title: 'DIY Flower Crown Workshop Recap',
      date: 'December 15, 2025',
      author: 'Michael Torres',
      excerpt:
        'Highlights from our recent flower crown workshop. See the beautiful creations our attendees made and get inspired for your own...',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&h=500&fit=crop',
      category: 'Events',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="pt-32 pb-24 px-6 md:px-12 bg-gradient-to-br from-darkGreen to-black text-center">
        <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl text-cream mb-6 font-normal">
          Our Blog
        </h1>
        <p className="text-lg md:text-xl text-cream/70 max-w-3xl mx-auto leading-relaxed">
          Stories, tips, and inspiration from the world of flowers. Stay updated with the latest
          trends, care guides, and behind-the-scenes moments.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="py-16 pb-24 px-6 md:px-12 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {posts.map((post, index) => (
              <div
                key={index}
                className="bg-darkGreen border border-sage/20 overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.1)] cursor-pointer group"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110"
                  />
                  <div className="absolute top-5 left-5 bg-terracotta text-charcoal px-4 py-2 text-xs tracking-widest uppercase font-semibold">
                    {post.category}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex gap-6 mb-4 text-sm text-sage">
                    <span className="flex items-center gap-2">📅 {post.date}</span>
                    <span className="flex items-center gap-2">
                      <User size={14} /> {post.author}
                    </span>
                  </div>
                  <h3 className="font-cormorant text-3xl md:text-4xl text-cream mb-4 leading-tight">
                    {post.title}
                  </h3>
                  <p className="leading-relaxed text-cream/75 mb-6">{post.excerpt}</p>
                  <span className="text-terracotta font-medium inline-flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
                    Read More <ChevronRight size={16} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;