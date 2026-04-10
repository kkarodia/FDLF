import React from 'react';

const About: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="pt-32 pb-24 px-6 md:px-12 bg-gradient-to-br from-darkGreen to-black text-white text-center">
        <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl mb-4 font-normal">
          About Flower of the Forest
        </h1>
        <p className="font-cormorant text-2xl md:text-3xl mb-6 italic opacity-90">
          Fleur de la Forêt
        </p>
        <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-95 leading-relaxed">
          Where passion for flowers meets artistry and dedication. Crafting beautiful moments since
          2018.
        </p>
      </div>

      {/* Origin Story Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-32">
          <div className="space-y-6">
            <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl text-forest font-normal">
              Our Origin Story
            </h2>
            <p className="text-lg leading-relaxed text-charcoal/85">
              It all began in a small garden behind founder Maria's childhood home. Surrounded by
              her grandmother's roses and wildflowers, she discovered that flowers weren't just
              beautiful—they were a language of emotions, capable of expressing what words could
              not.
            </p>
            <p className="text-lg leading-relaxed text-charcoal/85">
              In 2018, with a vision to share this language with the world, Flower of the Forest (Fleur de la Forêt) was born. What
              started as a humble flower cart in the local market has blossomed into a beloved
              florist serving hundreds of happy customers.
            </p>
            <p className="text-lg leading-relaxed text-charcoal/85">
              Today, we remain true to our roots: selecting the freshest blooms, creating unique
              arrangements, and treating every bouquet as a work of art that tells your story.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=1000&fit=crop"
              alt="Our story"
              className="w-full h-[500px] object-cover shadow-[20px_20px_60px_rgba(0,0,0,0.1)]"
            />
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1487070183336-b863922373d4?w=800&h=1000&fit=crop"
              alt="Our philosophy"
              className="w-full h-[500px] object-cover shadow-[20px_20px_60px_rgba(0,0,0,0.1)]"
            />
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl text-forest font-normal">
              Our Philosophy
            </h2>
            <p className="text-lg leading-relaxed text-charcoal/85">
              We believe that flowers have the power to transform moments into memories. Whether
              it's a wedding, a simple gesture of love, or a celebration of life, our arrangements
              are designed to capture the essence of your emotions.
            </p>
            <p className="text-lg leading-relaxed text-charcoal/85">
              Every stem is hand-selected for its quality and beauty. Every color is chosen to
              complement and enhance. Every arrangement is created with the care and attention it
              deserves.
            </p>
            <p className="text-lg leading-relaxed text-charcoal/85">
              We source locally whenever possible, supporting sustainable practices and ensuring the
              freshest blooms for our customers. Our commitment to quality and sustainability sets
              us apart.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-darkGreen px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Our Values
            </h2>
            <p className="text-lg text-charcoal/80">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              {
                icon: '🌸',
                title: 'Quality First',
                description:
                  'We never compromise on the quality of our flowers. Each bloom is carefully inspected to ensure it meets our high standards.',
              },
              {
                icon: '💚',
                title: 'Sustainability',
                description:
                  "We're committed to eco-friendly practices, from sourcing to packaging, protecting the planet for future generations.",
              },
              {
                icon: '✨',
                title: 'Creativity',
                description:
                  'Every arrangement is a unique creation, reflecting our artistic vision and your personal story.',
              },
              {
                icon: '🤝',
                title: 'Customer Care',
                description:
                  'Your satisfaction is our priority. We go above and beyond to ensure every experience is exceptional.',
              },
            ].map((value, index) => (
              <div key={index} className="text-center p-8">
                <div className="w-20 h-20 rounded-full bg-terracotta flex items-center justify-center mx-auto mb-6 text-4xl">
                  {value.icon}
                </div>
                <h3 className="font-cormorant text-3xl text-forest mb-4">{value.title}</h3>
                <p className="leading-relaxed text-charcoal/85">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="text-center mb-16">
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-charcoal/80">
            The passionate people behind every beautiful arrangement
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              name: 'Maria Santos',
              role: 'Founder & Lead Florist',
              experience: '20+ years of experience',
              image:
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
            },
            {
              name: 'James Chen',
              role: 'Event Designer',
              experience: 'Specializes in weddings',
              image:
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
            },
            {
              name: 'Sophie Williams',
              role: 'Creative Director',
              experience: 'Award-winning designer',
              image:
                'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
            },
          ].map((member, index) => (
            <div
              key={index}
              className="text-center transition-transform duration-300 hover:-translate-y-3"
            >
              <div className="w-48 h-48 rounded-full mx-auto mb-6 overflow-hidden border-4 border-sage">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-cormorant text-2xl md:text-3xl text-forest mb-2">
                {member.name}
              </h4>
              <p className="text-sage mb-4">{member.role}</p>
              <span className="text-sm text-charcoal/70">{member.experience}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;