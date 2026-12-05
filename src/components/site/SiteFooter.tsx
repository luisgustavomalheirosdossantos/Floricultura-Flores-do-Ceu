import React from 'react';
import { Clock, Flower2, Mail, MapPin, MessageCircle, Shield } from 'lucide-react';
import { ConfiguracoesLoja, PRODUCT_CATEGORIES } from '@/types/shop';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

interface SiteFooterProps {
  config: ConfiguracoesLoja;
  onNavigateAdmin: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ config, onNavigateAdmin }) => {
  const whatsappUrl = buildWhatsAppUrl(
    config.whatsapp,
    'Olá! Gostaria de falar com a Floricultura Flores do Céu.'
  );

  const instagramHandle = config.instagram?.trim() || '@floriculturafloresdoceu';
  const instagramSlug = instagramHandle.replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//, '');
  const instagramUrl = `https://instagram.com/${instagramSlug}`;

  return (
    <footer
      id="contato"
      className="bg-flora-green-950 text-flora-beige-100 pt-16 pb-10 border-t border-flora-green-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#inicio" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white/10 text-flora-rose-200 flex items-center justify-center">
                <Flower2 className="w-6 h-6" />
              </div>
              <div>
                <span className="font-display text-2xl font-bold text-white block leading-tight">
                  {config.nome_loja || 'Floricultura Flores do Céu'}
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-flora-rose-200/80">
                  Beleza, carinho &amp; sofisticação
                </span>
              </div>
            </a>

            <p className="text-sm text-flora-beige-200/80 leading-relaxed max-w-sm">
              Criamos buquês naturais, arranjos personalizados, orquídeas e cestas especiais para
              transformar sentimentos em lembranças inesquecíveis.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xl font-bold text-white">Navegação</h3>
            <ul className="space-y-2.5 text-sm text-flora-beige-200/80">
              <li>
                <a href="#inicio" className="hover:text-flora-rose-200 transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#nossa-floricultura" className="hover:text-flora-rose-200 transition-colors">
                  Nossa Floricultura
                </a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-flora-rose-200 transition-colors">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#ocasioes" className="hover:text-flora-rose-200 transition-colors">
                  Nossos Serviços
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-flora-rose-200 transition-colors">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-flora-rose-200 transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xl font-bold text-white">Categorias</h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-flora-beige-200/80">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category}>
                  <a href="#produtos" className="hover:text-flora-rose-200 transition-colors">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xl font-bold text-white">Contato</h3>
            <ul className="space-y-3 text-sm text-flora-beige-200/85">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-flora-rose-200 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-flora-rose-200 shrink-0" />
                  <span>
                    {config.whatsapp?.trim()
                      ? `WhatsApp: ${config.whatsapp}`
                      : 'Atendimento via WhatsApp'}
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-flora-rose-200 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-flora-rose-200 shrink-0"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>{instagramHandle}</span>
                </a>
              </li>

              {config.email_contato?.trim() && (
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-flora-rose-200 shrink-0" />
                  <span>{config.email_contato}</span>
                </li>
              )}

              {config.endereco?.trim() && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-flora-rose-200 shrink-0 mt-0.5" />
                  <span>{config.endereco}</span>
                </li>
              )}

              {config.horario_atendimento?.trim() && (
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-flora-rose-200 shrink-0 mt-0.5" />
                  <span>{config.horario_atendimento}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-flora-beige-200/65">
          <p>
            &copy; {new Date().getFullYear()} Floricultura Flores do Céu. Todos os direitos
            reservados.
          </p>

          <button
            type="button"
            onClick={onNavigateAdmin}
            className="inline-flex items-center gap-1.5 text-flora-beige-200/65 hover:text-white transition-colors cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Acesso Administrativo</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
