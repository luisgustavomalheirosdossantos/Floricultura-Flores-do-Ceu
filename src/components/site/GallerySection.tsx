import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'rosas-vermelhas',
    title: 'Buquês de rosas vermelhas',
    category: 'Buquês Clássicos',
    description:
      'Rosas aveludadas selecionadas com folhagem de eucalipto e laço em cetim para momentos românticos.',
    image: '/images/prod-buque-rosas.jpg',
  },
  {
    id: 'flores-coloridas',
    title: 'Arranjos de flores coloridas',
    category: 'Cores & Alegria',
    description:
      'Combinações vibrantes e harmoniosas de flores frescas da estação para iluminar qualquer ambiente.',
    image: '/images/prod-flores-aniversario.jpg',
  },
  {
    id: 'orquideas',
    title: 'Orquídeas',
    category: 'Elegância Duradoura',
    description:
      'Orquídeas Phalaenopsis em vasos artesanais de cerâmica, símbolo de sofisticação e carinho.',
    image: '/images/prod-orquidea.jpg',
  },
  {
    id: 'cestas-personalizadas',
    title: 'Cestas personalizadas',
    category: 'Presentes Exclusivos',
    description:
      'Cestas montadas sob medida com mini arranjos naturais e mimos especiais para surpreender.',
    image: '/images/prod-cesta-presente.jpg',
  },
  {
    id: 'decoracoes-florais',
    title: 'Decorações florais',
    category: 'Eventos & Mesas',
    description:
      'Composições florais delicadas pensadas para celebrações íntimas, almoços e ocasiões memoráveis.',
    image: '/images/gal-decoracao-floral.jpg',
  },
  {
    id: 'presentes-especiais',
    title: 'Presentes especiais',
    category: 'Edições Especiais',
    description:
      'Arranjos presenteáveis exclusivos com flores nobres para datas comemorativas e homenagens.',
    image: '/images/prod-datas-comemorativas.jpg',
  },
];

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
  };

  return (
    <section
      id="galeria"
      className="py-20 bg-gradient-to-b from-flora-beige-50 via-flora-beige-100/70 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <Badge variant="rose">Portfólio Visual</Badge>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-flora-green-950">
            Nossa galeria
          </h2>
          <p className="text-flora-green-900/75 text-base sm:text-lg">
            Cada detalhe reflete o cuidado, a criatividade e a qualidade das flores da Floricultura
            Flores do Céu. Clique em qualquer foto para ampliar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative rounded-3xl overflow-hidden bg-white border border-flora-beige-200 shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-flora-green-700/40"
            >
              <div className="aspect-[4/3] overflow-hidden bg-flora-beige-100 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-flora-green-950/75 via-flora-green-950/15 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-flora-green-950 flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-200 shadow-md">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <span className="text-[11px] uppercase tracking-widest text-flora-rose-200 font-semibold block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold leading-tight">{item.title}</h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Dialog open={selectedItem !== null} onClose={() => setSelectedIndex(null)}>
        {selectedItem && (
          <div className="grid grid-cols-1 md:grid-cols-12 bg-white">
            <div className="md:col-span-8 bg-flora-beige-100 relative aspect-[4/3] md:aspect-auto md:max-h-[75vh]">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Imagem anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-flora-green-950 shadow-md flex items-center justify-center transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Próxima imagem"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-flora-green-950 shadow-md flex items-center justify-center transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-center space-y-4">
              <Badge variant="lilac" className="w-fit">
                {selectedItem.category}
              </Badge>
              <h3 className="font-display text-3xl font-bold text-flora-green-950">
                {selectedItem.title}
              </h3>
              <p className="text-sm sm:text-base text-flora-green-900/75 leading-relaxed">
                {selectedItem.description}
              </p>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
};
