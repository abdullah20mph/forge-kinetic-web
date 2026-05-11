import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = 'auto'; // Unlock scrolling
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMobileMenuOpen]);

  const handleGetStarted = () => {
    window.location.href = '/get-started';
  };

  // const navItems = [
  //   { name: 'Home', href: '/' },
  //   { name: 'AI Employees', href: '/services' },
  //   { name: 'Portfolio', href: '/portfolio' },
  //   // { name: 'Blog', href: '/blog' },
  //   { name: 'About', href: '/about' },
  //   { name: 'Careers', href: '/careers' },
  //   { name: 'Contact', href: '/contact' },
  // ];
  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'AI Employees', href: '/services' },           // stronger CTA framing
    { name: 'AI Services', href: '/ai-services' },         // new AI Services page
    { name: 'AI Automation Guide', href: '/automation-guide' }, // new link to guide page
    { name: 'Use Cases', href: '/portfolio' },          // more descriptive than "Portfolio"
    { name: 'Blog', href: '/blog' },                         // link to the new headless blog
    { name: 'Career', href: '/careers' },                 // friendlier than "Careers"
    { name: 'Contact Us', href: '/contact' },                  // CTA-driven
  ];
  
  return (
    <>
      {/* Top Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="relative z-10 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              {/* Logo Image */}
              <img 
                src="/Agentum%20Ai-01.png" 
                alt="Agentum AI" 
                className="h-8 sm:h-10 w-auto object-contain"
                onError={(e) => {
                  // Fallback to text if image fails to load
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'block';
                }}
              />
              {/* Text fallback (hidden by default) */}
              <span 
                className="hidden text-xl sm:text-2xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent"
                style={{ display: 'none' }}
              >
                Agentum AI
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navItems.map((item) => {
                const isBlog = item.href === '/blog';
                if (isBlog) {
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-white/80 hover:text-white transition-colors duration-300 relative group text-sm lg:text-base"
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  );
                }
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-white/80 hover:text-white transition-colors duration-300 relative group text-sm lg:text-base"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                );
              })}
            </div>

            {/* Get Started */}
            <div className="hidden md:block">
              <Button
                onClick={handleGetStarted}
                className="bg-blue-500 hover:bg-blue-600 transition-all duration-300 hover:scale-105 text-sm sm:text-base px-3 sm:px-4 py-2 sm:py-2"
              >
                Get Started
              </Button>
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="text-white z-50 relative"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full-screen mobile menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-black/90 z-40 transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        } flex flex-col items-center justify-center space-y-6`}
      >
        {navItems.map((item) => {
          const isBlog = item.href === '/blog';
          if (isBlog) {
            return (
              <a
                key={item.name}
                href={item.href}
                className="text-white text-xl hover:text-blue-400 transition-colors duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            );
          }
          return (
            <Link
              key={item.name}
              to={item.href}
              className="text-white text-xl hover:text-blue-400 transition-colors duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          );
        })}
        <Button
          onClick={handleGetStarted}
          className="mt-4 bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-lg"
        >
          Get Started
        </Button>
      </div>
    </>
  );
};
