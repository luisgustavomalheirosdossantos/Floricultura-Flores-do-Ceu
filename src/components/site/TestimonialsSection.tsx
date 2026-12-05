import React from 'react';
import { Calendar, MessageSquareQuote, Star } from 'lucide-react';
import { Depoimento } from '@/types/shop';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface TestimonialsSectionProps {
  depoimentos: Depoimento[];
}

const DEMONSTRATIVE_TESTIMONIALS: Depoimento[] = [
  {
    id: 'demo-1',
    nome_cliente: 'Cliente Exemplo (Modelo)',
    cidade: 'Demonstração',
    avaliacao: 5,
    comentario:
      'Espaço reservado para avaliações reais de clientes que presentearam com os buquês e arranjos da Floricultura Flores do Céu.',
    isDemonstrativo: true,
  },
  {
    id: 'demo-2',
    nome_cliente: 'Avaliação Demonstrativa',
    cidade: 'Demonstração',
    avaliacao: 5,
    comentario:
      'Assim que os primeiros depoimentos forem cadastrados no painel administrativo, eles aparecerão automaticamente nesta seção.',
    isDemonstrativo: true,
  },
  {
    id: 'demo-3',
    nome_cliente: 'Depoimento Ilustrativo',
    cidade: 'Demonstração',
    avaliacao: 5,
    comentario:
      'Layout preparado para exibir nome do cliente, nota em estrelas, comentário completo e data da avaliação.',
    isDemonstrativo: true,
  },
];

function formatDatePtBr(rawDate?: string | null): string | null {
  if (!rawDate) return null;
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ depoimentos }) => {
  const hasRealTestimonials = depoimentos.length > 0;
  const itemsToRender = hasRealTestimonials ? depoimentos : DEMONSTRATIVE_TESTIMONIALS;

  return (
    <section id="depoimentos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <Badge variant="green">Experiências com a nossa floricultura</Badge>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-flora-green-950">
            Depoimentos de clientes
          </h2>
          <p className="text-flora-green-900/75 text-base sm:text-lg">
            {hasRealTestimonials
              ? 'Veja o carinho de quem já transformou momentos especiais com as nossas flores.'
              : 'Seção preparada para receber avaliações reais de nossos clientes. Abaixo estão apenas cartões demonstrativos ilustrativos.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {itemsToRender.map((item) => {
            const formattedDate = formatDatePtBr(item.data_avaliacao);
            return (
              <Card
                key={item.id}
                className="p-7 bg-flora-beige-50/70 hover:bg-white border-flora-beige-200 flex flex-col justify-between gap-5 hover:shadow-lg transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`${item.avaliacao} de 5 estrelas`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < item.avaliacao
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-flora-beige-300'
                          }`}
                        />
                      ))}
                    </div>

                    {item.isDemonstrativo ? (
                      <Badge variant="lilac" className="text-[10px]">
                        Conteúdo demonstrativo
                      </Badge>
                    ) : (
                      <MessageSquareQuote className="w-5 h-5 text-flora-rose-400" />
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-flora-green-900/80 leading-relaxed italic">
                    “{item.comentario}”
                  </p>
                </div>

                <div className="pt-4 border-t border-flora-beige-200/80 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm text-flora-green-950">
                      {item.nome_cliente}
                    </p>
                    {item.cidade && (
                      <p className="text-xs text-flora-green-900/60">{item.cidade}</p>
                    )}
                  </div>

                  {formattedDate && (
                    <span className="inline-flex items-center gap-1 text-xs text-flora-green-900/60">
                      <Calendar className="w-3.5 h-3.5" />
                      {formattedDate}
                    </span>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
