import React from 'react';
import { HelpCircle } from 'lucide-react';
import { Accordion, AccordionItemData } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

const FAQ_ITEMS: AccordionItemData[] = [
  {
    id: 'pedido',
    question: 'Como posso realizar um pedido?',
    answer:
      'Você pode escolher seu buquê, arranjo ou presente aqui no site e clicar em "Consultar pelo WhatsApp" ou "Faça seu pedido". Nossa equipe confirma os detalhes da composição e orienta todo o atendimento de forma personalizada.',
  },
  {
    id: 'pagamento',
    question: 'Quais formas de pagamento são aceitas?',
    answer:
      'As opções de pagamento disponíveis são informadas e combinadas diretamente durante o atendimento pelo WhatsApp, garantindo praticidade e segurança na confirmação do seu pedido.',
  },
  {
    id: 'entregas',
    question: 'A floricultura realiza entregas?',
    answer:
      'Sim, preparamos e enviamos cada pedido com todo cuidado para preservar a beleza e o frescor das flores. Consulte a disponibilidade de entrega para o endereço desejado diretamente pelo nosso WhatsApp.',
  },
  {
    id: 'personalizar',
    question: 'Posso personalizar meu buquê?',
    answer:
      'Com certeza! Criamos arranjos e buquês personalizados de acordo com a ocasião, paleta de cores, flores preferidas e estilo de quem vai receber. Basta nos contar sua ideia pelo WhatsApp.',
  },
  {
    id: 'antecedencia',
    question: 'Com quanto tempo de antecedência devo realizar meu pedido?',
    answer:
      'Para arranjos sob medida, cestas especiais ou datas comemorativas muito procuradas, recomendamos entrar em contato com antecedência pelo WhatsApp para verificarmos a disponibilidade das flores desejadas e o melhor agendamento.',
  },
  {
    id: 'conservar',
    question: 'Como conservar minhas flores por mais tempo?',
    answer:
      'Mantenha o arranjo em local fresco, arejado e protegido do sol direto ou de fontes de calor. Para buquês em vaso, troque a água regularmente, limpe o recipiente e faça um pequeno corte diagonal na ponta das hastes.',
  },
  {
    id: 'presente',
    question: 'Posso enviar flores como presente para outra pessoa?',
    answer:
      'Sim! Você pode enviar flores diretamente para o destinatário e ainda incluir uma mensagem especial para acompanhar o presente. Informe os dados da pessoa presenteada ao finalizar o atendimento pelo WhatsApp.',
  },
];

export const FaqSection: React.FC = () => {
  return (
    <section
      id="faq"
      className="py-20 bg-gradient-to-b from-flora-beige-50 to-flora-beige-100/70"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <Badge variant="lilac">
            <HelpCircle className="w-3.5 h-3.5" />
            Dúvidas frequentes
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-flora-green-950">
            Perguntas frequentes
          </h2>
          <p className="text-flora-green-900/75 text-base sm:text-lg">
            Reunimos as principais informações para ajudar você a fazer sua encomenda com
            tranquilidade.
          </p>
        </div>

        <Accordion items={FAQ_ITEMS} />
      </div>
    </section>
  );
};
