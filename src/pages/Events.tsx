import React from 'react';
import { Calendar } from 'lucide-react';

const Events: React.FC = () => {
  const events = [
    {
      title: 'Wedding Floral Design Workshop',
      date: 'February 14, 2026',
      time: '2:00 PM - 5:00 PM',
      description:
        'Learn the art of creating stunning wedding bouquets and centerpieces. Perfect for DIY brides or aspiring florists.',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop',
      spots: '12 spots left',
    },
    {
      title: 'Spring Garden Party',
      date: 'March 21, 2026',
      time: '11:00 AM - 3:00 PM',
      description:
        'Celebrate the arrival of spring with us! Enjoy live music, floral arrangements demonstrations, and exclusive discounts.',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop',
      spots: 'Open event',
    },
    {
      title: 'Corporate Event Decoration Showcase',
      date: 'April 5, 2026',
      time: '6:00 PM - 8:00 PM',
      description:
        'Explore our corporate event decoration services. See how we can transform your business events with elegant floral designs.',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop',
      spots: 'RSVP required',
    },
    {
      title: "Mother's Day Special",
      date: 'May 10, 2026',
      time: 'All day',
      description:
        "Pre-order your Mother's Day bouquets and get 20% off. Limited edition arrangements available.",
      image: 'https://images.unsplash.com/photo-1503777119540-ce54b422baff?w=600&h=400&fit=crop',
      spots: 'Pre-order now',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="pt-32 pb-24 px-6 md:px-12 bg-gradient-to-br from-darkGreen to-black text-white text-center">
        <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl mb-6 font-normal">
          Upcoming Events
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90 leading-relaxed">
          Join us for workshops, celebrations, and special occasions. Experience the beauty of
          flowers in unique and memorable ways.
        </p>
      </div>

      {/* Events Grid */}
      <div className="py-24 px-6 md:px-12 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {events.map((event, index) => (
              <div
                key={index}
                className="bg-darkGreen border border-sage/20 overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110"
                  />
                  <div className="absolute top-5 right-5 bg-terracotta text-charcoal px-4 py-2 text-sm font-semibold tracking-wider">
                    {event.spots}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex gap-8 mb-6 text-sm text-sage">
                    <span className="flex items-center gap-2">
                      <Calendar size={16} /> {event.date}
                    </span>
                    <span className="flex items-center gap-2">🕐 {event.time}</span>
                  </div>
                  <h3 className="font-cormorant text-3xl md:text-4xl text-cream mb-4">
                    {event.title}
                  </h3>
                  <p className="leading-relaxed text-cream/70 mb-6">{event.description}</p>
                  <button className="px-8 py-4 bg-terracotta text-charcoal uppercase tracking-widest text-sm font-medium hover:bg-terracotta/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-terracotta/30">
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;