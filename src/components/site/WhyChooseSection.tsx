import React from 'react';
import { Flower, HeartHandshake, Palette, Truck } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const BENEFITS = [
  {
    title: 'Flores selecionadas',
    description:
      'Trabalhamos com flores cuidadosamente selecionadas para proporcionar beleza e qualidade em cada arranjo.',
    icon: Flower,
    accent: 'bg-flora-green-100 text-flora-green-800',
  },
  {
    title: 'Arranjos personalizados',
    description:
      'Criamos composições especiais de acordo com a ocasião, preferência e estilo de cada cliente.',
    icon: Palette,
    accent: 'bg-flora-rose-100 text-flora-rose-600',
  },
  {
    title: 'Atendimento especial',
    description:
      'Oferecemos atendimento atencioso para ajudar você a escolher o presente ideal.',
    icon: HeartHandshake,
    accent: 'bg-flora-lilac-100 text-flora-lilac-600',
  },
  {
    title: 'Entrega com carinho',
    description:
      'Preparamos cada pedido com cuidado para que as flores cheguem em perfeitas condições ao destinatário.',
    icon: Truck,
    accent: 'bg-flora-beige-200 text-flora-green-900',
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section id="nossa-floricultura" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <Badge variant="green">Nossos diferenciais</Badge>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-flora-green-950">
            Por que escolher a Flores do Céu?
          </h2>
          <p className="text-flora-green-900/70 text-base sm:text-lg">
            Unimos sensibilidade botânica, curadoria de flores frescas e dedicação em cada detalhe
            para encantar quem recebe.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="p-7 bg-flora-beige-50/60 hover:bg-white hover:-translate-y-1.5 hover:shadow-xl hover:shadow-flora-green-900/5 border-flora-beige-200/90 group"
              >
                <div
                  className={`w-13 h-13 rounded-2xl ${item.accent} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-flora-green-950 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-flora-green-900/75 leading-relaxed">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
