import React, { useMemo, useState } from 'react';
import { Loader2, MessageCircle, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { PRODUCT_CATEGORIES, Produto } from '@/types/shop';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { buildWhatsAppUrl, formatBRL } from '@/lib/whatsapp';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

interface ProductsSectionProps {
  produtos: Produto[];
  loading: boolean;
  error?: string | null;
  whatsapp?: string;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  produtos,
  loading,
  error,
  whatsapp,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const { addItem, setIsOpen } = useCart();

  const categories = ['Todos', ...PRODUCT_CATEGORIES];

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Todos') return produtos;
    return produtos.filter(
      (p) => p.categoria.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [produtos, selectedCategory]);

  return (
    <section
      id="produtos"
      className="py-20 bg-gradient-to-b from-flora-beige-100/80 via-flora-beige-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <Badge variant="rose">Catálogo atualizado em tempo real</Badge>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-flora-green-950">
              Nossos produtos
            </h2>
            <p className="text-flora-green-900/75 text-base sm:text-lg">
              Explore nossas coleções de buquês, arranjos florais, orquídeas, plantas e cestas
              especiais preparados com frescor e delicadeza.
            </p>
          </div>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border',
                  active
                    ? 'bg-flora-green-800 text-white border-flora-green-800 shadow-sm'
                    : 'bg-white text-flora-green-900/80 border-flora-beige-200 hover:border-flora-green-700/40 hover:bg-flora-green-50'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Loading state */}
        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center text-flora-green-800 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-flora-green-700" />
            <p className="text-sm font-medium">Carregando catálogo da floricultura...</p>
          </div>
        ) : error ? (
          <div className="py-12 px-6 rounded-3xl bg-flora-rose-50 border border-flora-rose-200 text-center text-flora-rose-600">
            <p className="font-medium">{error}</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-14 px-6 rounded-3xl bg-white border border-flora-beige-200 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-flora-rose-400 mx-auto" />
            <p className="font-display text-2xl font-bold text-flora-green-950">
              Nenhum produto disponível nesta categoria no momento
            </p>
            <p className="text-sm text-flora-green-900/70 max-w-md mx-auto">
              Converse com nossa equipe pelo WhatsApp para montarmos um arranjo exclusivo para a
              sua ocasião.
            </p>
            <a
              href={buildWhatsAppUrl(
                whatsapp,
                `Olá! Gostaria de consultar opções de ${selectedCategory} na Floricultura Flores do Céu.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block pt-2"
            >
              <Button variant="default">
                <MessageCircle className="w-4 h-4" />
                <span>Consultar pelo WhatsApp</span>
              </Button>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((produto) => {
              const formattedPrice = formatBRL(produto.preco);
              const productWhatsAppUrl = buildWhatsAppUrl(
                whatsapp,
                `Olá! Gostaria de consultar sobre o produto "${produto.nome}" (${produto.categoria}) da Floricultura Flores do Céu.`
              );

              return (
                <Card
                  key={produto.id}
                  className="overflow-hidden flex flex-col bg-white hover:-translate-y-1.5 hover:shadow-xl hover:shadow-flora-green-900/8 group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-flora-beige-100">
                    <img
                      src={produto.imagem_url}
                      alt={produto.nome}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="beige" className="bg-white/90 backdrop-blur-sm shadow-xs">
                        {produto.categoria}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-flora-green-950 leading-snug">
                          {produto.nome}
                        </h3>
                      </div>
                      <p className="text-sm text-flora-green-900/70 leading-relaxed line-clamp-3">
                        {produto.descricao}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-flora-beige-100">
                      <div className="flex items-center justify-between">
                        {formattedPrice ? (
                          <span className="text-base font-bold text-flora-green-800">
                            {formattedPrice}
                          </span>
                        ) : (
                          <span className="text-xs font-semibold uppercase tracking-wider text-flora-rose-600">
                            Sob consulta
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            addItem(produto, 1);
                            setIsOpen(true);
                          }}
                          title="Adicionar à sacola de pedido"
                          className="inline-flex items-center gap-1 text-xs font-medium text-flora-lilac-600 hover:text-flora-green-900 px-2.5 py-1 rounded-full bg-flora-lilac-50 hover:bg-flora-lilac-100 transition cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <a
                        href={productWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Button variant="default" size="sm" className="w-full justify-center">
                          <MessageCircle className="w-4 h-4" />
                          <span>Consultar pelo WhatsApp</span>
                        </Button>
                      </a>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
