import React, { useEffect, useState } from 'react';
import { ConfiguracoesLoja, Depoimento, Produto } from '@/types/shop';
import { SiteHeader } from './SiteHeader';
import { HeroSection } from './HeroSection';
import { WhyChooseSection } from './WhyChooseSection';
import { ProductsSection } from './ProductsSection';
import { OccasionsSection } from './OccasionsSection';
import { GallerySection } from './GallerySection';
import { TestimonialsSection } from './TestimonialsSection';
import { FaqSection } from './FaqSection';
import { FinalCtaSection } from './FinalCtaSection';
import { SiteFooter } from './SiteFooter';
import { CartDrawer } from './CartDrawer';

interface PublicSiteProps {
  onNavigateAdmin: () => void;
}

const DEFAULT_CONFIG: ConfiguracoesLoja = {
  nome_loja: 'Floricultura Flores do Céu',
  whatsapp: '',
  instagram: '@floriculturafloresdoceu',
  email_contato: '',
  endereco: '',
  horario_atendimento: '',
};

export const PublicSite: React.FC<PublicSiteProps> = ({ onNavigateAdmin }) => {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [depoimentos, setDepoimentos] = useState<Depoimento[]>([]);
  const [config, setConfig] = useState<ConfiguracoesLoja>(DEFAULT_CONFIG);
  const [loadingProdutos, setLoadingProdutos] = useState(true);
  const [errorProdutos, setErrorProdutos] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadStorefrontData() {
      try {
        setLoadingProdutos(true);
        const [prodRes, depRes, cfgRes] = await Promise.all([
          fetch('/api/produtos'),
          fetch('/api/depoimentos'),
          fetch('/api/configuracoes'),
        ]);

        if (!active) return;

        if (prodRes.ok) {
          const data = await prodRes.json();
          setProdutos(Array.isArray(data.produtos) ? data.produtos : []);
          setErrorProdutos(null);
        } else {
          setErrorProdutos('Não foi possível carregar os produtos no momento.');
        }

        if (depRes.ok) {
          const data = await depRes.json();
          setDepoimentos(Array.isArray(data.depoimentos) ? data.depoimentos : []);
        }

        if (cfgRes.ok) {
          const data = await cfgRes.json();
          if (data.configuracoes) {
            setConfig(data.configuracoes);
          }
        }
      } catch (err) {
        console.error('Erro ao carregar dados da vitrine:', err);
        if (active) {
          setErrorProdutos('Não foi possível conectar ao catálogo no momento.');
        }
      } finally {
        if (active) setLoadingProdutos(false);
      }
    }

    loadStorefrontData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-flora-beige-50 text-flora-green-950">
      <SiteHeader whatsapp={config.whatsapp} onNavigateAdmin={onNavigateAdmin} />

      <main className="flex-1">
        <HeroSection whatsapp={config.whatsapp} />
        <WhyChooseSection />
        <ProductsSection
          produtos={produtos}
          loading={loadingProdutos}
          error={errorProdutos}
          whatsapp={config.whatsapp}
        />
        <OccasionsSection whatsapp={config.whatsapp} />
        <GallerySection />
        <TestimonialsSection depoimentos={depoimentos} />
        <FaqSection />
        <FinalCtaSection whatsapp={config.whatsapp} />
      </main>

      <SiteFooter config={config} onNavigateAdmin={onNavigateAdmin} />
      <CartDrawer whatsapp={config.whatsapp} />
    </div>
  );
};
