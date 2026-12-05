import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

interface OccasionsSectionProps {
  whatsapp?: string;
}

const OCCASIONS = [
  {
    title: 'Dia dos Namorados',
    text: 'Declare seu amor com buquês românticos de rosas e composições apaixonantes.',
    image: '/images/prod-buque-rosas.jpg',
    tag: 'Romance',
  },
  {
    title: 'Dia das Mães',
    text: 'Retribua todo carinho com orquídeas, cestas e arranjos cheios de ternura.',
    image: '/images/prod-orquidea.jpg',
    tag: 'Gratidão',
  },
  {
    title: 'Aniversários',
    text: 'Flores alegres e luminosas para celebrar a vida de alguém especial.',
    image: '/images/prod-flores-aniversario.jpg',
    tag: 'Celebração',
  },
  {
    title: 'Casamentos',
    text: 'Buquês de noiva e arranjos delicados que eternizam o grande sim.',
    image: '/images/gal-decoracao-floral.jpg',
    tag: 'Cerimônia',
  },
  {
    title: 'Pedidos de namoro',
    text: 'Um gesto simbólico e inesquecível para marcar o início de uma história.',
    image: '/images/prod-buque-personalizado.jpg',
    tag: 'Encanto',
  },
  {
    title: 'Aniversários de relacionamento',
    text: 'Comemore cada ano juntos com flores que renovam o romantismo.',
    image: '/images/prod-datas-comemorativas.jpg',
    tag: 'Cumplicidade',
  },
  {
    title: 'Homenagens e momentos especiais',
    text: 'Expresse respeito, afeto e presença com arranjos preparados com sensibilidade.',
    image: '/images/prod-arranjo-floral.jpg',
    tag: 'Afeto',
  },
];

export const OccasionsSection: React.FC<OccasionsSectionProps> = ({ whatsapp }) => {
  return (
    <section id="ocasioes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <Badge variant="lilac">Nossos Serviços &amp; Momentos</Badge>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-flora-green-950">
            Ocasiões especiais
          </h2>
          <p className="text-flora-green-900/75 text-base sm:text-lg">
            Cada fase da vida merece um gesto à altura. Estamos presentes nos momentos mais
            marcantes para transformar sentimentos em flores.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {OCCASIONS.map((occasion, index) => {
            const url = buildWhatsAppUrl(
              whatsapp,
              `Olá! Gostaria de encomendar flores para "${occasion.title}" na Floricultura Flores do Céu.`
            );
            const isWide = index === OCCASIONS.length - 1;

            return (
              <div
                key={occasion.title}
                className={`group relative rounded-3xl overflow-hidden bg-flora-beige-100 border border-flora-beige-200 shadow-sm hover:shadow-xl transition-all duration-300 ${
                  isWide ? 'sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12' : 'flex flex-col'
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    isWide ? 'aspect-[16/9] lg:aspect-auto lg:col-span-5 lg:min-h-[260px]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={occasion.image}
                    alt={occasion.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-flora-rose-600 shadow-xs">
                      <Heart className="w-3 h-3 fill-flora-rose-400 text-flora-rose-400" />
                      {occasion.tag}
                    </span>
                  </div>
                </div>

                <div
                  className={`p-6 flex flex-col justify-between gap-4 bg-white ${
                    isWide ? 'lg:col-span-7 lg:p-8 justify-center' : 'flex-1'
                  }`}
                >
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-flora-green-950">
                      {occasion.title}
                    </h3>
                    <p className="text-sm sm:text-base text-flora-green-900/75 leading-relaxed">
                      {occasion.text}
                    </p>
                  </div>

                  <div>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-flora-green-800 hover:text-flora-rose-600 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Presentear alguém especial</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
