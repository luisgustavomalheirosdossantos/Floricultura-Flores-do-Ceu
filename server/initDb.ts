import { sql } from './db.ts';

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

const INITIAL_PRODUCTS = [
  {
    nome: 'Buquê Encanto de Rosas',
    slug: 'buque-encanto-de-rosas',
    categoria: 'Buquês de rosas',
    descricao:
      'Rosas frescas cuidadosamente selecionadas com folhagens de eucalipto e acabamento artesanal em papel nobre.',
    preco: 159.9,
    imagem_url: '/images/prod-buque-rosas.jpg',
    ativo: true,
    disponivel: true,
    destaque: true,
    estoque: 15,
    ordem: 1,
  },
  {
    nome: 'Buquê Sob Medida Flores do Céu',
    slug: 'buque-sob-medida-flores-do-ceu',
    categoria: 'Buquês personalizados',
    descricao:
      'Composição exclusiva criada de acordo com as cores, flores e estilo escolhidos especialmente para quem você ama.',
    preco: 189.9,
    imagem_url: '/images/prod-buque-personalizado.jpg',
    ativo: true,
    disponivel: true,
    destaque: true,
    estoque: 12,
    ordem: 2,
  },
  {
    nome: 'Arranjo Jardim Sereno',
    slug: 'arranjo-jardim-sereno',
    categoria: 'Arranjos florais',
    descricao:
      'Arranjo elegante em vaso de cerâmica com flores nobres da estação em tons suaves para decorar ou presentear.',
    preco: 219.9,
    imagem_url: '/images/prod-arranjo-floral.jpg',
    ativo: true,
    disponivel: true,
    destaque: true,
    estoque: 10,
    ordem: 3,
  },
  {
    nome: 'Cesta Carinho & Flores',
    slug: 'cesta-carinho-e-flores',
    categoria: 'Cestas de presentes',
    descricao:
      'Cesta artesanal harmonizada com mini arranjo natural e mimos selecionados para surpreender com delicadeza.',
    preco: 249.9,
    imagem_url: '/images/prod-cesta-presente.jpg',
    ativo: true,
    disponivel: true,
    destaque: true,
    estoque: 8,
    ordem: 4,
  },
  {
    nome: 'Planta Ornamental Paz & Verde',
    slug: 'planta-ornamental-paz-e-verde',
    categoria: 'Plantas ornamentais',
    descricao:
      'Planta natural vigorosa em cachepô minimalista, ideal para trazer vida, frescor e bem-estar a qualquer ambiente.',
    preco: 139.9,
    imagem_url: '/images/prod-planta-ornamental.jpg',
    ativo: true,
    disponivel: true,
    destaque: false,
    estoque: 14,
    ordem: 5,
  },
  {
    nome: 'Orquídea Phalaenopsis Elegante',
    slug: 'orquidea-phalaenopsis-elegante',
    categoria: 'Orquídeas',
    descricao:
      'Orquídea de hastes floridas selecionadas, cultivada com todo cuidado e finalizada em vaso decorativo sofisticado.',
    preco: 199.9,
    imagem_url: '/images/prod-orquidea.jpg',
    ativo: true,
    disponivel: true,
    destaque: true,
    estoque: 9,
    ordem: 6,
  },
  {
    nome: 'Buquê Celebração de Aniversário',
    slug: 'buque-celebracao-de-aniversario',
    categoria: 'Flores para aniversários',
    descricao:
      'Combinação alegre e luminosa de flores frescas para celebrar mais um ano de vida com cor, perfume e afeto.',
    preco: 169.9,
    imagem_url: '/images/prod-flores-aniversario.jpg',
    ativo: true,
    disponivel: true,
    destaque: false,
    estoque: 12,
    ordem: 7,
  },
  {
    nome: 'Box Floral Datas Especiais',
    slug: 'box-floral-datas-especiais',
    categoria: 'Flores para datas comemorativas',
    descricao:
      'Caixa presenteável luxuosa com flores selecionadas e laço em cetim, perfeita para homenagens e datas inesquecíveis.',
    preco: 229.9,
    imagem_url: '/images/prod-datas-comemorativas.jpg',
    ativo: true,
    disponivel: true,
    destaque: true,
    estoque: 10,
    ordem: 8,
  },
];

let initialized = false;

export async function ensureDatabaseSchema(): Promise<void> {
  if (initialized) return;

  await sql`
    CREATE TABLE IF NOT EXISTS produtos (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      nome TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      categoria TEXT NOT NULL,
      descricao TEXT NOT NULL,
      preco NUMERIC(10, 2),
      imagem_url TEXT NOT NULL,
      ativo BOOLEAN NOT NULL DEFAULT true,
      disponivel BOOLEAN NOT NULL DEFAULT true,
      destaque BOOLEAN NOT NULL DEFAULT false,
      estoque INTEGER NOT NULL DEFAULT 10,
      ordem INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT now(),
      updated_at TIMESTAMPTZ DEFAULT now()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS depoimentos (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      nome_cliente TEXT NOT NULL,
      cidade TEXT,
      avaliacao INTEGER NOT NULL DEFAULT 5 CHECK (avaliacao >= 1 AND avaliacao <= 5),
      comentario TEXT NOT NULL,
      data_avaliacao DATE,
      ativo BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ DEFAULT now()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS configuracoes_loja (
      id INTEGER PRIMARY KEY DEFAULT 1,
      nome_loja TEXT NOT NULL DEFAULT 'Floricultura Flores do Céu',
      whatsapp TEXT NOT NULL DEFAULT '',
      instagram TEXT NOT NULL DEFAULT '@floriculturafloresdoceu',
      email_contato TEXT NOT NULL DEFAULT '',
      endereco TEXT NOT NULL DEFAULT '',
      horario_atendimento TEXT NOT NULL DEFAULT '',
      updated_at TIMESTAMPTZ DEFAULT now()
    )
  `;

  // Seed default store configuration row if absent
  const existingConfig = await sql`SELECT id FROM configuracoes_loja WHERE id = 1 LIMIT 1`;
  if (existingConfig.length === 0) {
    await sql`
      INSERT INTO configuracoes_loja (id, nome_loja, whatsapp, instagram, email_contato, endereco, horario_atendimento)
      VALUES (1, 'Floricultura Flores do Céu', '', '@floriculturafloresdoceu', '', '', '')
      ON CONFLICT (id) DO NOTHING
    `;
  }

  // Seed initial catalog products only when table is completely empty
  const countRes = await sql`SELECT COUNT(*)::int AS total FROM produtos`;
  if ((countRes[0]?.total ?? 0) === 0) {
    for (const item of INITIAL_PRODUCTS) {
      await sql`
        INSERT INTO produtos (
          nome, slug, categoria, descricao, preco, imagem_url, ativo, disponivel, destaque, estoque, ordem
        ) VALUES (
          ${item.nome},
          ${item.slug},
          ${item.categoria},
          ${item.descricao},
          ${item.preco},
          ${item.imagem_url},
          ${item.ativo},
          ${item.disponivel},
          ${item.destaque},
          ${item.estoque},
          ${item.ordem}
        )
        ON CONFLICT (slug) DO NOTHING
      `;
    }
  }

  initialized = true;
}
