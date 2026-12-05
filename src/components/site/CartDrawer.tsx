import React from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { buildWhatsAppUrl, formatBRL } from '@/lib/whatsapp';

interface CartDrawerProps {
  whatsapp?: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ whatsapp }) => {
  const {
    items,
    subtotal,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    clearCart,
    buildWhatsAppSummary,
  } = useCart();

  if (!isOpen) return null;

  const checkoutUrl = buildWhatsAppUrl(whatsapp, buildWhatsAppSummary());
  const formattedSubtotal = subtotal > 0 ? formatBRL(subtotal) : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-flora-green-950/60 backdrop-blur-xs flex justify-end"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-flora-beige-200">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-flora-green-800" />
              <h3 className="font-display text-2xl font-bold text-flora-green-950">
                Sacola de Pedido
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full hover:bg-flora-beige-100 text-flora-green-900 cursor-pointer"
              aria-label="Fechar sacola"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="py-16 text-center space-y-2 text-flora-green-900/65">
              <ShoppingBag className="w-10 h-10 mx-auto text-flora-beige-300" />
              <p className="text-sm font-medium">Sua sacola de pedido está vazia.</p>
            </div>
          ) : (
            <ul className="divide-y divide-flora-beige-100 my-4">
              {items.map(({ produto, quantidade }) => {
                const unitPrice = formatBRL(produto.preco);
                return (
                  <li key={produto.id} className="py-4 flex gap-3.5">
                    <img
                      src={produto.imagem_url}
                      alt={produto.nome}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-flora-beige-100"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-flora-green-950 truncate">
                        {produto.nome}
                      </p>
                      <p className="text-xs text-flora-green-900/60">{produto.categoria}</p>
                      {unitPrice && (
                        <p className="text-xs font-semibold text-flora-green-800 mt-1">
                          {unitPrice}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(produto.id, quantidade - 1)}
                          className="w-7 h-7 rounded-full border border-flora-beige-300 flex items-center justify-center hover:bg-flora-beige-100 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-semibold w-5 text-center">
                          {quantidade}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(produto.id, quantidade + 1)}
                          className="w-7 h-7 rounded-full border border-flora-beige-300 flex items-center justify-center hover:bg-flora-beige-100 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(produto.id)}
                      className="text-flora-rose-500 hover:text-flora-rose-600 p-1 self-start cursor-pointer"
                      aria-label="Remover item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="pt-4 border-t border-flora-beige-200 space-y-3">
            {formattedSubtotal && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-flora-green-900/70">Estimativa dos itens</span>
                <span className="text-lg font-bold text-flora-green-950">
                  {formattedSubtotal}
                </span>
              </div>
            )}

            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button className="w-full justify-center" size="lg">
                <MessageCircle className="w-4 h-4" />
                <span>Finalizar pedido pelo WhatsApp</span>
              </Button>
            </a>

            <button
              type="button"
              onClick={clearCart}
              className="w-full text-xs text-flora-green-900/60 hover:text-flora-rose-600 py-1 cursor-pointer"
            >
              Limpar sacola
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
