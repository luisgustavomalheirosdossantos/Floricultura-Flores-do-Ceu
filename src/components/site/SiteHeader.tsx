import React, { useEffect, useState } from 'react';
import { Flower2, Menu, ShoppingBag, Shield, X, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  whatsapp?: string;
  onNavigateAdmin: () => void;
}

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Nossa Floricultura', href: '#nossa-floricultura' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Nossos Serviços', href: '#ocasioes' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ whatsapp, onNavigateAdmin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, setIsOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const orderUrl = buildWhatsAppUrl(
    whatsapp,
    'Olá! Gostaria de fazer um pedido na Floricultura Flores do Céu.'
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-flora-beige-200'
          : 'bg-flora-beige-50/90 backdrop-blur-sm border-b border-flora-beige-200/60'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group shrink-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-flora-green-800 to-flora-green-700 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
            <Flower2 className="w-6 h-6" />
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-xl sm:text-2xl text-flora-green-950 tracking-tight block">
              Floricultura Flores do Céu
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-flora-rose-600 font-semibold hidden sm:block">
              Arte Floral &amp; Presentes
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-flora-green-900/80 hover:text-flora-green-950 relative py-1 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-flora-rose-400 after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {totalItems > 0 && (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Ver sacola de pedido"
              className="relative p-2.5 rounded-full bg-flora-rose-50 text-flora-rose-600 hover:bg-flora-rose-100 transition cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-flora-green-800 text-white text-[11px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onNavigateAdmin}
            title="Painel Administrativo"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-flora-green-800/75 hover:text-flora-green-950 hover:bg-flora-beige-200/70 transition cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Painel</span>
          </button>

          <a href={orderUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="default" size="default" className="gap-2">
              <MessageCircle className="w-4 h-4" />
              <span>Faça seu pedido</span>
            </Button>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          {totalItems > 0 && (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Ver sacola de pedido"
              className="relative p-2 rounded-full bg-flora-rose-50 text-flora-rose-600 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-flora-green-800 text-white text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="p-2.5 rounded-xl text-flora-green-900 hover:bg-flora-beige-200/60 transition cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-flora-beige-200 bg-white px-4 py-5 space-y-2 shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-flora-green-900 hover:bg-flora-beige-100 transition"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-3 border-t border-flora-beige-200 flex flex-col gap-2.5">
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              <Button className="w-full justify-center">
                <MessageCircle className="w-4 h-4" />
                <span>Faça seu pedido</span>
              </Button>
            </a>
            <Button
              variant="outline"
              onClick={() => {
                setMobileOpen(false);
                onNavigateAdmin();
              }}
              className="w-full justify-center"
            >
              <Shield className="w-4 h-4" />
              <span>Painel Administrativo</span>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
