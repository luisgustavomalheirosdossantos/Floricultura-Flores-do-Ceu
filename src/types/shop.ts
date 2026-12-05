export const PRODUCT_CATEGORIES = [
  'Buquês de rosas',
  'Buquês personalizados',
  'Arranjos florais',
  'Cestas de presentes',
  'Plantas ornamentais',
  'Orquídeas',
  'Flores para aniversários',
  'Flores para datas comemorativas',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export interface Produto {
  id: string;
  nome: string;
  slug: string;
  categoria: string;
  descricao: string;
  preco: string | number | null;
  imagem_url: string;
  ativo: boolean;
  disponivel: boolean;
  destaque: boolean;
  estoque: number;
  ordem: number;
  created_at?: string;
  updated_at?: string;
}

export interface Depoimento {
  id: string;
  nome_cliente: string;
  cidade?: string | null;
  avaliacao: number;
  comentario: string;
  data_avaliacao?: string | null;
  ativo?: boolean;
  isDemonstrativo?: boolean;
}

export interface ConfiguracoesLoja {
  nome_loja: string;
  whatsapp: string;
  instagram: string;
  email_contato: string;
  endereco: string;
  horario_atendimento: string;
}
