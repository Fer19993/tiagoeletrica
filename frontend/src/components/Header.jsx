import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X } from 'lucide-react';
import { companyInfo } from '../data/mock';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      {/* Top Bar */}
      <div className="bg-amber-500 text-slate-900 py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm font-medium">
          <div className="flex items-center gap-4">
            <a href={`tel:${companyInfo.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone size={16} />
              <span className="hidden sm:inline">{companyInfo.phone}</span>
            </a>
            <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail size={16} />
              <span className="hidden md:inline">{companyInfo.email}</span>
            </a>
          </div>
          <span className="text-xs sm:text-sm">{companyInfo.workingHours}</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">{companyInfo.name}</h1>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-amber-400 transition-colors font-medium">
              Início
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-amber-400 transition-colors font-medium">
              Sobre
            </button>
            <button onClick={() => scrollToSection('services')} className="text-white hover:text-amber-400 transition-colors font-medium">
              Serviços
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-amber-400 transition-colors font-medium">
              Contato
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 bg-slate-800/95 backdrop-blur-md rounded-lg mb-4">
            <div className="flex flex-col gap-4 px-4">
              <button onClick={() => scrollToSection('home')} className="text-white hover:text-amber-400 transition-colors font-medium text-left py-2">
                Início
              </button>
              <button onClick={() => scrollToSection('about')} className="text-white hover:text-amber-400 transition-colors font-medium text-left py-2">
                Sobre
              </button>
              <button onClick={() => scrollToSection('services')} className="text-white hover:text-amber-400 transition-colors font-medium text-left py-2">
                Serviços
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-white hover:text-amber-400 transition-colors font-medium text-left py-2">
                Contato
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
