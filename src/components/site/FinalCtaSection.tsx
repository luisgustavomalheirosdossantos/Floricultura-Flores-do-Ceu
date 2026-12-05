import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

interface FinalCtaSectionProps {
  whatsapp?: string;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ whatsapp }) => {
  const url = buildWhatsAppUrl(
    whatsapp,
    'Olá! Quero fazer meu pedido pela Floricultura Flores do Céu.'
  );

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-flora-green-950/15 min-h-[380px] flex items-center">
          <img
            src="/images/cta-flores-delicadas.jpg"
            alt="Flores delicadas ao pôr do sol — Floricultura Flores do Céu"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-flora-green-950/88 via-flora-green-950/70 to-flora-green-950/35" />

          <div className="relative z-10 max-w-2xl p-8 sm:p-12 lg:p-16 text-white space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-flora-rose-100 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              Presentes com alma e delicadeza
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Surpreenda alguém especial com a beleza das flores!
            </h2>

            <p className="text-base sm:text-lg text-flora-beige-100/90 leading-relaxed">
              Escolha seu arranjo favorito e deixe a Floricultura Flores do Céu fazer parte desse
              momento.
            </p>

            <div className="pt-2">
              <a href={url} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="rose"
                  className="shadow-lg shadow-flora-rose-600/30 text-base px-8"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Fazer meu pedido pelo WhatsApp</span>
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
