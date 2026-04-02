import React from 'react';
import { Shield, Clock, DollarSign, Award, Users, ThumbsUp } from 'lucide-react';
import { companyInfo } from '../data/mock';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Profissionais Qualificados",
      description: "Equipe treinada e certificada para garantir serviços de qualidade com total segurança."
    },
    {
      icon: Clock,
      title: "Atendimento Rápido",
      description: "Agilidade no atendimento e execução dos serviços, respeitando seus prazos."
    },
    {
      icon: DollarSign,
      title: "Preço Justo",
      description: "Orçamento transparente sem custos ocultos. Pagamento facilitado."
    },
    {
      icon: Award,
      title: "Garantia de Serviço",
      description: "Todos os serviços são realizados com garantia e nota fiscal."
    },
    {
      icon: Users,
      title: "Atendimento Personalizado",
      description: "Cada cliente é único. Oferecemos soluções sob medida para suas necessidades."
    },
    {
      icon: ThumbsUp,
      title: "Satisfação Garantida",
      description: "Nosso compromisso é com a sua satisfação total."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Sobre Nós
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Referência em Serviços Elétricos e Hidráulicos em {companyInfo.address}
            </h2>

            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              A {companyInfo.name} é uma empresa especializada em serviços elétricos, hidráulicos e instalações em geral.
              Com anos de experiência no mercado, oferecemos soluções completas e seguras para residências e comércios.
            </p>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Nossa equipe é formada por profissionais qualificados e comprometidos com a excelência.
              Trabalhamos com as melhores práticas do mercado, sempre priorizando a segurança e a satisfação dos nossos clientes.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-slate-700 font-medium">Atendimento 24h</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-slate-700 font-medium">Orçamento Grátis</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-slate-700 font-medium">Garantia de 90 dias</span>
              </div>
            </div>
          </div>

          {/* Right Content - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="text-amber-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
