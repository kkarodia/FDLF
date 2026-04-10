import React from 'react';

type PageType = 'home' | 'events' | 'gallery' | 'blog' | 'about' | 'contact';

interface HomeProps {
  setPage: (page: PageType) => void;
}

const Home: React.FC<HomeProps> = ({ setPage }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-6 md:px-12 bg-gradient-to-br from-charcoal via-darkGreen to-black relative overflow-hidden">
        <div className="absolute top-[-50%] right-[-20%] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(122,143,111,0.15)_0%,transparent_70%)]"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10 py-24">
          <div className="space-y-8 animate-fadeInUp">
            <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl font-normal leading-tight text-cream">
              A perfect gift for your special and lovely person
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-cream/80">
              Bouquet is a perfect gift for every person, make your special person love you, order
              our bouquet now.
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
              <button
                onClick={() => setPage('contact')}
                className="px-8 py-4 bg-terracotta text-charcoal uppercase tracking-widest text-sm font-medium hover:bg-terracotta/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-terracotta/30"
              >
                Order Now
              </button>
              <button
                onClick={() => setPage('gallery')}
                className="px-8 py-4 bg-transparent text-cream border-2 border-cream/40 uppercase tracking-widest text-sm font-medium hover:bg-cream hover:text-charcoal hover:border-cream transition-all duration-300"
              >
                View Gallery
              </button>
            </div>
          </div>

          <div className="relative animate-fadeInRight">
            <img
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=1000&fit=crop"
              alt="Beautiful flower bouquet"
              className="w-full h-[500px] md:h-[600px] object-cover shadow-[20px_20px_60px_rgba(0,0,0,0.4)]"
            />
            <div className="absolute bottom-[-20px] left-[-30px] bg-terracotta text-charcoal p-8 shadow-[0_15px_40px_rgba(244,197,208,0.5)] animate-float">
              <h3 className="font-cormorant text-4xl mb-2 font-semibold"></h3>
              <p className="text-base opacity-90 font-medium">Happy Customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-darkGreen">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-normal text-cream mb-4">
              Various services we provide to make beauty bouquets
            </h2>
            <p className="text-lg md:text-xl text-cream/70 mt-6">
              From custom designs to event decoration, we bring your floral visions to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                title: 'Bouquet Design',
                description:
                  'We will design a unique and beauty bouquet like your want, you can choose your bouquet style and colour.',
              },
              {
                title: 'Event Decoration',
                description:
                  "Don't have a time to decorate your wedding, room event your bouquet? we will make it for you all of it.",
              },
              {
                title: 'Prewedding',
                description:
                  'Take your prewedding picture with us, we have a lot of benefit you can get and we will contact us.',
              },
              {
                title: 'Floral gifting',
                description:
                  'Want some of beauty flower for your occasion, we have a various and beauty flower in our garden.',
              },
              
            ].map((service, index) => (
              <div
                key={index}
                className="p-10 bg-charcoal transition-all duration-400 relative overflow-hidden group hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-terracotta before:scale-x-0 before:transition-transform before:duration-400 hover:before:scale-x-100"
              >
                <h3 className="font-cormorant text-3xl text-cream mb-4">{service.title}</h3>
                <p className="leading-relaxed text-cream/70">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-black text-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl mb-8">
              A lot of benefits you will get from us
            </h2>
          </div>

          <ul className="space-y-10">
            {[
              {
                title: 'Affordable Price',
                description:
                  'We provide the most affordable price than everyone else with premium quality you can get.',
              },
              {
                title: 'Best Quality',
                description:
                  'Quality of flower and bouquet is our priority because we want to make our customer happy.',
              },
              {
                title: 'Unique Style',
                description:
                  'We have a unique style from another florist, we always have a new and beauty style in our collection.',
              },
              {
                title: 'Easy Payment',
                description:
                  "We accept any payment to pay, you don't worry to pay it and we will send it to you as soon as possible.",
              },
            ].map((benefit, index) => (
              <li
                key={index}
                className="flex items-start gap-6 opacity-0 animate-fadeInLeft"
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <div className="w-12 h-12 rounded-full bg-terracotta flex items-center justify-center flex-shrink-0 text-xl text-charcoal font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="font-cormorant text-2xl md:text-3xl mb-2">{benefit.title}</h4>
                  <p className="opacity-80 leading-relaxed">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Home;