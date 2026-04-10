import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

type PageType = 'home' | 'events' | 'gallery' | 'blog' | 'about' | 'contact';

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage, scrolled }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: { name: string; page: PageType }[] = [
    { name: 'Home', page: 'home' },
    { name: 'Events', page: 'events' },
    { name: 'Gallery', page: 'gallery' },
    { name: 'Blog', page: 'blog' },
    { name: 'About', page: 'about' },
    { name: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: PageType) => {
    setCurrentPage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 flex justify-between items-center transition-all duration-400 bg-transparent"
      >
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => handleNavClick('home')}
        >
          <img 
            src={logo} 
            alt="Flower of the Forest" 
            className="h-16 md:h-20 w-auto transition-transform duration-300 group-hover:scale-105"
          />
          
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-10 list-none">
          {navItems.map((item) => (
            <li
              key={item.page}
              className={`text-sm tracking-wider cursor-pointer relative font-normal transition-colors duration-300 hover:text-terracotta ${
                currentPage === item.page ? 'text-terracotta' : 'text-cream'
              }`}
              onClick={() => handleNavClick(item.page)}
            >
              {item.name}
              {currentPage === item.page && (
                <span className="absolute bottom-[-5px] left-0 right-0 h-[2px] bg-terracotta animate-slideIn"></span>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={28} className="text-cream" />
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`fixed top-0 right-0 w-full h-screen bg-charcoal z-[60] transition-all duration-400 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div
          className="absolute top-6 right-6 cursor-pointer"
          onClick={() => setMenuOpen(false)}
        >
          <X size={32} className="text-cream" />
        </div>
        <ul className="list-none mt-20 px-8">
          {navItems.map((item, index) => (
            <li
              key={item.page}
              className="font-cormorant text-5xl my-8 cursor-pointer text-cream hover:text-terracotta transition-colors duration-300 opacity-0 animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
              onClick={() => handleNavClick(item.page)}
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;