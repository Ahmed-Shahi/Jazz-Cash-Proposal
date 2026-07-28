import React, { useState, useEffect } from 'react';
import { Menu, X, Smartphone, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Financials', href: '#financials' },
    { name: 'Impact', href: '#impact' },
    { name: 'Awards', href: '#awards' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detection
      const sections = navLinks.map(link => link.href.substring(1));
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#0B0C10]/90 backdrop-blur-md border-b border-gray-800/60 shadow-xl py-3' 
        : 'bg-gradient-to-b from-[#0B0C10]/90 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D11919] to-[#E61C24] p-0.5 shadow-lg shadow-[#D11919]/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0B0C10] rounded-[10px] flex items-center justify-center font-black text-lg text-white">
                <span className="text-[#FFCC00]">J</span>
                <span className="text-[#E61C24]">C</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl text-white tracking-tight leading-none group-hover:text-[#E61C24] transition-colors">
                Jazz<span className="text-[#E61C24]">Cash</span>
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase mt-0.5">
                BY MMBL
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-gray-900/60 p-1.5 rounded-full border border-gray-800/80 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#D11919] text-white shadow-md shadow-[#D11919]/30 font-semibold'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle light and dark mode"
              className="p-2.5 rounded-full text-gray-300 hover:text-white bg-gray-900/60 border border-gray-800/80 hover:border-[#D11919]/50 transition-all duration-200"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="https://play.google.com/store/apps/details?id=com.techlogix.mobilinkcustomer&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-[#D11919] hover:bg-[#B51313] text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-[#D11919]/25 hover:shadow-[#D11919]/40 hover:scale-[1.02] transition-all duration-200"
            >
              <Smartphone className="w-4 h-4" />
              <span >Download App</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-gray-300 hover:text-white bg-gray-900/80 border border-gray-800 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0C10]/95 backdrop-blur-xl border-b border-gray-800 px-4 pt-3 pb-6 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-semibold text-gray-200 hover:bg-gray-800/80 hover:text-white flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-4 h-4 text-gray-500" />
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-gray-800">
              <a
                href="#products"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#D11919] text-white py-3 rounded-xl font-bold shadow-lg shadow-[#D11919]/30"
              >
                <Smartphone className="w-5 h-5" />
                <span>Download App</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
