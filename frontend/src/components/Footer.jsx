import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import { companyInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-amber-400 mb-4">{companyInfo.name}</h3>
            <p className="text-gray-400 mb-6">
              {companyInfo.tagline}
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-amber-400 transition-colors">Início</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-amber-400 transition-colors">Sobre Nós</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-amber-400 transition-colors">Serviços</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-amber-400 transition-colors">Contato</button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Serviços</h4>
            <ul className="space-y-3">
              <li className="text-gray-400">Serviços Elétricos</li>
              <li className="text-gray-400">Instalação de Ar Condicionado</li>
              <li className="text-gray-400">Serviços Hidráulicos</li>
              <li className="text-gray-400">Chuveiro a Gás</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${companyInfo.phone}`} className="text-gray-400 hover:text-amber-400 transition-colors flex items-center gap-2">
                  <Phone size={16} />
                  {companyInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${companyInfo.email}`} className="text-gray-400 hover:text-amber-400 transition-colors flex items-center gap-2">
                  <Mail size={16} />
                  {companyInfo.email}
                </a>
              </li>
              <li className="text-gray-400 flex items-center gap-2">
                <MapPin size={16} />
                {companyInfo.address}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              {currentYear} {companyInfo.name}. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-sm">
              Desenvolvido com ❤️ em Pinhais, PR
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
