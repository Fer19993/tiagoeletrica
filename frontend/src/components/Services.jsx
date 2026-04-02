import React, { useState } from 'react';
import { Zap, Wind, Droplet, Flame, ChevronRight, Check } from 'lucide-react';
import { services } from '../data/mock';

const iconMap = {
  Zap: Zap,
  Wind: Wind,
  Droplet: Droplet,
  Flame: Flame
};

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Nossos Serviços
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Soluções Completas para sua Casa ou Empresa
          </h2>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Oferecemos uma ampla gama de serviços elétricos e hidráulicos,
            todos executados com qualidade e garantia.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveService(index)}
                  className={`p-6 rounded-xl text-left transition-all duration-300 ${
                    activeService === index
                      ? 'bg-amber-500 text-white shadow-lg'
                      : 'bg-white text-slate-900 hover:shadow-md'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                    activeService === index ? 'bg-white/20' : 'bg-amber-100'
                  }`}>
                    <IconComponent className={activeService === index ? 'text-white' : 'text-amber-600'} size={24} />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                  <p className={`text-sm ${activeService === index ? 'text-white/90' : 'text-gray-600'}`}>
                    {service.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Service Detail */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="h-64 overflow-hidden">
              <img
                src={services[activeService].image}
                alt={services[activeService].title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {services[activeService].title}
              </h3>

              <p className="text-gray-600 mb-6">
                {services[activeService].description}
              </p>

              <ul className="space-y-3">
                {services[activeService].features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-slate-700">
                    <div className="w-5 h-5 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="text-amber-600" size={14} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 text-amber-600 font-semibold hover:text-amber-700 transition-colors"
              >
                Solicitar Orçamento
                <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
