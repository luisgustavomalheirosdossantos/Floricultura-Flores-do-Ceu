import React from 'react';
import { ArrowDownRight, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

interface HeroSectionProps {
  whatsapp?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ whatsapp }) => {
  const whatsappUrl = buildWhatsAppUrl(
    whatsapp,
    'Olá! Gostaria de conhecer os buquês e arranjos da Floricultura Flores do Céu.'
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-flora-beige-100 via-flora-beige-50 to-white pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Decorative soft botanical blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-flora-rose-100/60 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-flora-lilac-100/70 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-7">
            <Badge variant="rose" className="py-1.5 px-4 text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              Flores naturais selecionadas todos os dias
            </Badge>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-flora-green-950 leading-[1.08] tracking-tight">
              Flores que transformam momentos em lembranças inesquecíveis.
            </h1>

            <p className="text-base sm:text-lg text-flora-green-900/75 leading-relaxed max-w-xl">
              Na Floricultura Flores do Céu, cada flor carrega um sentimento. Criamos buquês,
              arranjos e presentes especiais para tornar seus momentos ainda mais memoráveis.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a href="#produtos">
                <Button size="lg" variant="default" className="w-full sm:w-auto">
                  <span>Conheça nossos produtos</span>
                  <ArrowDownRight className="w-4 h-4" />
                </Button>
              </a>

              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-flora-rose-400/50 text-flora-rose-600 hover:bg-flora-rose-50 hover:border-flora-rose-500"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Peça pelo WhatsApp</span>
                </Button>
              </a>
            </div>

            {/* Subtle trust highlights */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-flora-beige-200/80 max-w-lg">
              <div>
                <p className="font-display text-2xl font-bold text-flora-green-900">100%</p>
                <p className="text-xs text-flora-green-900/65">Flores frescas e naturais</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-flora-rose-600">Sob medida</p>
                <p className="text-xs text-flora-green-900/65">Arranjos personalizados</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-flora-lilac-600">Com carinho</p>
                <p className="text-xs text-flora-green-900/65">Atendimento atencioso</p>
              </div>
            </div>
          </div>

          {/* Hero Photography */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="rounded-[2.25rem] overflow-hidden shadow-2xl shadow-flora-green-950/10 border-4 border-white bg-flora-beige-100 aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4]">
                <img
                  src="/images/hero-bouquet.jpg"
                  alt="Buquê artesanal de flores naturais da Floricultura Flores do Céu"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>

              {/* Floating delicate card */}
              <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-5 -left-5 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-xl border border-flora-beige-200 animate-float-slow">
                <div className="w-10 h-10 rounded-xl bg-flora-lilac-100 text-flora-lilac-600 flex items-center justify-center font-display font-bold text-lg">
                  ✿
                </div>
                <div>
                  <p className="text-sm font-semibold text-flora-green-950">
                    Composição Artesanal
                  </p>
                  <p className="text-xs text-flora-green-900/65">
                    Embalagem nobre e acabamento delicado
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
