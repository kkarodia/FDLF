import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className=" bg-charcoal">
      {/* Hero Section */}
      <div className="pt-32 pb-24 px-6 md:px-12 bg-gradient-to-br from-darkGreen to-black text-center">
        <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl text-cream mb-6 font-normal">
          Get In Touch
        </h1>
        <p className="text-lg md:text-xl text-cream/70 max-w-3xl mx-auto leading-relaxed">
          We'd love to hear from you. Whether you have a question about our services, pricing, or
          anything else, our team is ready to answer all your questions.
        </p>
      </div>

      {/* Contact Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 pb-24 bg-charcoal">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div>
            <h2 className="font-cormorant text-4xl md:text-5xl text-cream mb-8">
              Contact Information
            </h2>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-sage flex items-center justify-center flex-shrink-0 text-white">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="font-cormorant text-2xl text-cream mb-2">Phone</h3>
                  <p className="text-cream/70 leading-relaxed">
                    +27 (079) 745-4942
                    <br />
                    Mon-Fri: 9AM - 4PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-sage flex items-center justify-center flex-shrink-0 text-white">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-cormorant text-2xl text-cream mb-2">Email</h3>
                  <p className="text-cream/70 leading-relaxed">
                    orders@floweroftheforest.co.za
                    <br />
                    We'll respond within 24 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-sage flex items-center justify-center flex-shrink-0 text-white">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-cormorant text-2xl text-cream mb-2">Visit Our Shop</h3>
                  <p className="text-cream/70 leading-relaxed">
                    96 Buttery Road
                    <br />
                    Umgeni Park, 4051
                  </p>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="bg-charcoal text-white border border-sage/30 p-12">
              <h3 className="font-cormorant text-3xl mb-6">Opening Hours</h3>
              <div className="space-y-4">
                <div className="flex justify-between pb-3 border-b border-white/10">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-white/10">
                  <span>Saturday</span>
                  <span>10:00 AM - 00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-darkGreen p-8 md:p-12">
            <h2 className="font-cormorant text-4xl md:text-5xl text-cream mb-8">
              Send Us a Message
            </h2>

            <form className="space-y-6">
              <div>
                <label className="block mb-2 text-cream font-medium text-sm tracking-wider">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  required
                  className="w-full p-4 border border-sage/30 bg-charcoal text-cream font-jost text-base transition-all duration-300 focus:outline-none focus:border-sage focus:shadow-[0_0_0_3px_rgba(122,143,111,0.2)]"
                />
              </div>

              <div>
                <label className="block mb-2 text-cream font-medium text-sm tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  required
                  className="w-full p-4 border border-sage/30 bg-charcoal text-cream font-jost text-base transition-all duration-300 focus:outline-none focus:border-sage focus:shadow-[0_0_0_3px_rgba(122,143,111,0.2)]"
                />
              </div>

              <div>
                <label className="block mb-2 text-cream font-medium text-sm tracking-wider">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  className="w-full p-4 border border-sage/30 bg-charcoal text-cream font-jost text-base transition-all duration-300 focus:outline-none focus:border-sage focus:shadow-[0_0_0_3px_rgba(122,143,111,0.2)]"
                />
              </div>

              <div>
                <label className="block mb-2 text-cream font-medium text-sm tracking-wider">
                  Service Interested In
                </label>
                <select className="w-full p-4 border border-sage/30 bg-charcoal text-cream font-jost text-base transition-all duration-300 focus:outline-none focus:border-sage focus:shadow-[0_0_0_3px_rgba(122,143,111,0.2)]">
                  <option>Select a service</option>
                  <option>Bouquet Design</option>
                  <option>Event Decoration</option>
                  <option>Wedding Flowers</option>
                  <option>Garden Care</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-cream font-medium text-sm tracking-wider">
                  Message
                </label>
                <textarea
                  placeholder="Tell us about your floral needs..."
                  required
                  rows={6}
                  className="w-full p-4 border border-sage/30 bg-charcoal text-cream font-jost text-base resize-y transition-all duration-300 focus:outline-none focus:border-sage focus:shadow-[0_0_0_3px_rgba(122,143,111,0.2)]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-terracotta text-charcoal uppercase tracking-widest text-sm font-medium hover:bg-terracotta/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-terracotta/30 mt-4"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;