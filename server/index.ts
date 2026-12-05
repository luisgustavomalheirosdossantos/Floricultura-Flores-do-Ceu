import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { sql, testDbConnection } from './db.ts';
import { ensureDatabaseSchema } from './initDb.ts';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'florasystem_secret_key_floricultura';

app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Interface do usuário autenticado no JWT
interface UserTokenPayload {
  id: string;
  email: string;
  nome_completo: string;
  tipo_usuario: string;
}

// Rota de Health Check
app.get('/api/health', async (_req: Request, res: Response) => {
  try {
    const isConnected = await testDbConnection();
    res.json({
      status: 'ok',
      database: isConnected ? 'connected' : 'error',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao conectar ao banco de dados Neon.' });
  }
});

// 1. Rota de Cadastro (Register)
app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const { nome_completo, email, senha, confirmacao_senha, telefone } = req.body;

    // Validações básicas
    if (!nome_completo || !email || !senha) {
      return res.status(400).json({ error: 'Preencha todos os campos obrigatórios.' });
    }

    if (senha.length < 6) {
      return res.status(400).json({ error: 'A senha deve possuir no mínimo 6 caracteres.' });
    }

    if (confirmacao_senha && senha !== confirmacao_senha) {
      return res.status(400).json({ error: 'As senhas não coincidem.' });
    }

    // Validar formato de e-mail básico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Informe um e-mail válido.' });
    }

    const emailNormalizado = email.toLowerCase().trim();

    // 8. Verificar se o e-mail já está cadastrado
    const existing = await sql`
      SELECT id FROM usuarios WHERE email = ${emailNormalizado} LIMIT 1
    `;

    if (existing.length > 0) {
      return res.status(409).json({ error: 'Este e-mail já está cadastrado no sistema.' });
    }

    // 3. Hash seguro da senha com bcrypt
    const saltRounds = 10;
    const senha_hash = await bcrypt.hash(senha, saltRounds);

    // Salvar na tabela usuarios do Neon
    const inserted = await sql`
      INSERT INTO usuarios (nome_completo, email, senha_hash, telefone, tipo_usuario)
      VALUES (${nome_completo.trim()}, ${emailNormalizado}, ${senha_hash}, ${telefone || null}, 'admin')
      RETURNING id, nome_completo, email, telefone, tipo_usuario, created_at
    `;

    const novoUsuario = inserted[0];

    // Gerar token JWT de sessão
    const payload: UserTokenPayload = {
      id: novoUsuario.id,
      email: novoUsuario.email,
      nome_completo: novoUsuario.nome_completo,
      tipo_usuario: novoUsuario.tipo_usuario || 'admin',
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

    // Enviar cookie seguro HTTP-only + token no corpo
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias
    });

    return res.status(201).json({
      message: 'Conta criada com sucesso!',
      user: {
        id: novoUsuario.id,
        nome_completo: novoUsuario.nome_completo,
        email: novoUsuario.email,
        telefone: novoUsuario.telefone,
        tipo_usuario: novoUsuario.tipo_usuario,
      },
      token,
    });
  } catch (error: any) {
    console.error('[ERRO REGISTER]:', error);
    return res.status(500).json({
      error: 'Não foi possível concluir o cadastro no momento. Tente novamente mais tarde.',
    });
  }
});

// 2. Rota de Login
app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ error: 'Informe o e-mail e a senha.' });
    }

    const emailNormalizado = email.toLowerCase().trim();

    // Consultar usuário no Neon
    const users = await sql`
      SELECT id, nome_completo, email, senha_hash, telefone, tipo_usuario
      FROM usuarios
      WHERE email = ${emailNormalizado}
      LIMIT 1
    `;

    if (users.length === 0) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
    }

    const user = users[0];

    // Verificar hash da senha
    const senhaValida = await bcrypt.compare(senha, user.senha_hash);
    if (!senhaValida) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
    }

    // Gerar token JWT
    const payload: UserTokenPayload = {
      id: user.id,
      email: user.email,
      nome_completo: user.nome_completo,
      tipo_usuario: user.tipo_usuario || 'admin',
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      message: 'Login realizado com sucesso!',
      user: {
        id: user.id,
        nome_completo: user.nome_completo,
        email: user.email,
        telefone: user.telefone,
        tipo_usuario: user.tipo_usuario,
      },
      token,
    });
  } catch (error: any) {
    console.error('[ERRO LOGIN]:', error);
    return res.status(500).json({
      error: 'Ocorreu um erro ao realizar o login. Verifique sua conexão e tente novamente.',
    });
  }
});

// 3. Rota para Obter Sessão Atual (Me)
app.get('/api/auth/me', async (req: Request, res: Response) => {
  try {
    const token = req.cookies.token || req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ error: 'Não autenticado.' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as UserTokenPayload;

    // Buscar dados atualizados no banco Neon
    const users = await sql`
      SELECT id, nome_completo, email, telefone, tipo_usuario, created_at
      FROM usuarios
      WHERE id = ${decoded.id}
      LIMIT 1
    `;

    if (users.length === 0) {
      return res.status(401).json({ error: 'Usuário não encontrado.' });
    }

    return res.json({ user: users[0] });
  } catch (error) {
    return res.status(401).json({ error: 'Sessão inválida ou expirada.' });
  }
});

// 4. Rota de Logout
app.post('/api/auth/logout', (_req: Request, res: Response) => {
  res.clearCookie('token');
  return res.json({ message: 'Sessão encerrada com sucesso.' });
});

// Middleware de autenticação para rotas administrativas
interface AuthenticatedRequest extends Request {
  user?: UserTokenPayload;
}

async function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const token = req.cookies.token || req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ error: 'Não autenticado.' });
    }
    const decoded = jwt.verify(token, JWT_SECRET) as UserTokenPayload;
    req.user = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: 'Sessão inválida ou expirada.' });
  }
}

function createSlug(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `produto-${Date.now()}`;
}

// ============================================================
// ROTAS PÚBLICAS DO SITE INSTITUCIONAL
// ============================================================

// Listar produtos ativos e disponíveis para comercialização
app.get('/api/produtos', async (req: Request, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const categoria = typeof req.query.categoria === 'string' ? req.query.categoria.trim() : '';

    const produtos = categoria && categoria !== 'Todos'
      ? await sql`
          SELECT id, nome, slug, categoria, descricao, preco, imagem_url, ativo, disponivel, destaque, estoque, ordem, created_at
          FROM produtos
          WHERE ativo = true AND disponivel = true AND categoria = ${categoria}
          ORDER BY ordem ASC, created_at DESC
        `
      : await sql`
          SELECT id, nome, slug, categoria, descricao, preco, imagem_url, ativo, disponivel, destaque, estoque, ordem, created_at
          FROM produtos
          WHERE ativo = true AND disponivel = true
          ORDER BY ordem ASC, created_at DESC
        `;

    return res.json({ produtos });
  } catch (error) {
    console.error('[ERRO GET /api/produtos]:', error);
    return res.status(500).json({ error: 'Erro ao carregar os produtos.' });
  }
});

// Listar depoimentos ativos
app.get('/api/depoimentos', async (_req: Request, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const depoimentos = await sql`
      SELECT id, nome_cliente, cidade, avaliacao, comentario, data_avaliacao, created_at
      FROM depoimentos
      WHERE ativo = true
      ORDER BY data_avaliacao DESC NULLS LAST, created_at DESC
    `;
    return res.json({ depoimentos });
  } catch (error) {
    console.error('[ERRO GET /api/depoimentos]:', error);
    return res.status(500).json({ error: 'Erro ao carregar depoimentos.' });
  }
});

// Obter configurações públicas da loja (WhatsApp, Instagram, endereço, horário)
app.get('/api/configuracoes', async (_req: Request, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const rows = await sql`
      SELECT nome_loja, whatsapp, instagram, email_contato, endereco, horario_atendimento
      FROM configuracoes_loja
      WHERE id = 1
      LIMIT 1
    `;
    return res.json({
      configuracoes: rows[0] || {
        nome_loja: 'Floricultura Flores do Céu',
        whatsapp: '',
        instagram: '@floriculturafloresdoceu',
        email_contato: '',
        endereco: '',
        horario_atendimento: '',
      },
    });
  } catch (error) {
    console.error('[ERRO GET /api/configuracoes]:', error);
    return res.status(500).json({ error: 'Erro ao carregar configurações da floricultura.' });
  }
});

// ============================================================
// ROTAS ADMINISTRATIVAS PROTEGIDAS (PAINEL DE GESTÃO)
// ============================================================

app.get('/api/admin/produtos', requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const produtos = await sql`
      SELECT id, nome, slug, categoria, descricao, preco, imagem_url, ativo, disponivel, destaque, estoque, ordem, created_at, updated_at
      FROM produtos
      ORDER BY ordem ASC, created_at DESC
    `;
    return res.json({ produtos });
  } catch (error) {
    console.error('[ERRO GET /api/admin/produtos]:', error);
    return res.status(500).json({ error: 'Erro ao listar produtos administrativos.' });
  }
});

app.post('/api/admin/produtos', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const {
      nome,
      categoria,
      descricao,
      preco,
      imagem_url,
      ativo = true,
      disponivel = true,
      destaque = false,
      estoque = 10,
      ordem = 0,
    } = req.body;

    if (!nome?.trim() || !categoria?.trim() || !descricao?.trim() || !imagem_url?.trim()) {
      return res.status(400).json({ error: 'Nome, categoria, descrição e imagem são obrigatórios.' });
    }

    const baseSlug = createSlug(nome);
    const existingSlug = await sql`SELECT id FROM produtos WHERE slug = ${baseSlug} LIMIT 1`;
    const slug = existingSlug.length > 0 ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;
    const precoNumeric = preco === '' || preco === null || preco === undefined ? null : Number(preco);

    const inserted = await sql`
      INSERT INTO produtos (nome, slug, categoria, descricao, preco, imagem_url, ativo, disponivel, destaque, estoque, ordem)
      VALUES (
        ${nome.trim()},
        ${slug},
        ${categoria.trim()},
        ${descricao.trim()},
        ${Number.isFinite(precoNumeric) ? precoNumeric : null},
        ${imagem_url.trim()},
        ${Boolean(ativo)},
        ${Boolean(disponivel)},
        ${Boolean(destaque)},
        ${Number(estoque) || 0},
        ${Number(ordem) || 0}
      )
      RETURNING *
    `;

    return res.status(201).json({ produto: inserted[0] });
  } catch (error) {
    console.error('[ERRO POST /api/admin/produtos]:', error);
    return res.status(500).json({ error: 'Não foi possível cadastrar o produto.' });
  }
});

app.put('/api/admin/produtos/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const { id } = req.params;
    const {
      nome,
      categoria,
      descricao,
      preco,
      imagem_url,
      ativo,
      disponivel,
      destaque,
      estoque,
      ordem,
    } = req.body;

    if (!nome?.trim() || !categoria?.trim() || !descricao?.trim() || !imagem_url?.trim()) {
      return res.status(400).json({ error: 'Nome, categoria, descrição e imagem são obrigatórios.' });
    }

    const precoNumeric = preco === '' || preco === null || preco === undefined ? null : Number(preco);

    const updated = await sql`
      UPDATE produtos
      SET
        nome = ${nome.trim()},
        categoria = ${categoria.trim()},
        descricao = ${descricao.trim()},
        preco = ${Number.isFinite(precoNumeric) ? precoNumeric : null},
        imagem_url = ${imagem_url.trim()},
        ativo = ${Boolean(ativo)},
        disponivel = ${Boolean(disponivel)},
        destaque = ${Boolean(destaque)},
        estoque = ${Number(estoque) || 0},
        ordem = ${Number(ordem) || 0},
        updated_at = now()
      WHERE id = ${id}
      RETURNING *
    `;

    if (updated.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    return res.json({ produto: updated[0] });
  } catch (error) {
    console.error('[ERRO PUT /api/admin/produtos/:id]:', error);
    return res.status(500).json({ error: 'Não foi possível atualizar o produto.' });
  }
});

app.delete('/api/admin/produtos/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const { id } = req.params;
    const deleted = await sql`DELETE FROM produtos WHERE id = ${id} RETURNING id`;
    if (deleted.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }
    return res.json({ message: 'Produto removido com sucesso.' });
  } catch (error) {
    console.error('[ERRO DELETE /api/admin/produtos/:id]:', error);
    return res.status(500).json({ error: 'Não foi possível remover o produto.' });
  }
});

app.get('/api/admin/depoimentos', requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const depoimentos = await sql`
      SELECT id, nome_cliente, cidade, avaliacao, comentario, data_avaliacao, ativo, created_at
      FROM depoimentos
      ORDER BY created_at DESC
    `;
    return res.json({ depoimentos });
  } catch (error) {
    console.error('[ERRO GET /api/admin/depoimentos]:', error);
    return res.status(500).json({ error: 'Erro ao carregar depoimentos.' });
  }
});

app.post('/api/admin/depoimentos', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const { nome_cliente, cidade, avaliacao = 5, comentario, data_avaliacao, ativo = true } = req.body;
    if (!nome_cliente?.trim() || !comentario?.trim()) {
      return res.status(400).json({ error: 'Nome do cliente e comentário são obrigatórios.' });
    }
    const rating = Math.min(5, Math.max(1, Number(avaliacao) || 5));
    const inserted = await sql`
      INSERT INTO depoimentos (nome_cliente, cidade, avaliacao, comentario, data_avaliacao, ativo)
      VALUES (
        ${nome_cliente.trim()},
        ${cidade?.trim() || null},
        ${rating},
        ${comentario.trim()},
        ${data_avaliacao || null},
        ${Boolean(ativo)}
      )
      RETURNING *
    `;
    return res.status(201).json({ depoimento: inserted[0] });
  } catch (error) {
    console.error('[ERRO POST /api/admin/depoimentos]:', error);
    return res.status(500).json({ error: 'Não foi possível salvar o depoimento.' });
  }
});

app.delete('/api/admin/depoimentos/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const { id } = req.params;
    const deleted = await sql`DELETE FROM depoimentos WHERE id = ${id} RETURNING id`;
    if (deleted.length === 0) {
      return res.status(404).json({ error: 'Depoimento não encontrado.' });
    }
    return res.json({ message: 'Depoimento removido com sucesso.' });
  } catch (error) {
    console.error('[ERRO DELETE /api/admin/depoimentos/:id]:', error);
    return res.status(500).json({ error: 'Não foi possível remover o depoimento.' });
  }
});

app.put('/api/admin/configuracoes', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await ensureDatabaseSchema();
    const { nome_loja, whatsapp, instagram, email_contato, endereco, horario_atendimento } = req.body;
    const updated = await sql`
      UPDATE configuracoes_loja
      SET
        nome_loja = ${nome_loja?.trim() || 'Floricultura Flores do Céu'},
        whatsapp = ${whatsapp?.trim() || ''},
        instagram = ${instagram?.trim() || ''},
        email_contato = ${email_contato?.trim() || ''},
        endereco = ${endereco?.trim() || ''},
        horario_atendimento = ${horario_atendimento?.trim() || ''},
        updated_at = now()
      WHERE id = 1
      RETURNING *
    `;
    return res.json({ configuracoes: updated[0] });
  } catch (error) {
    console.error('[ERRO PUT /api/admin/configuracoes]:', error);
    return res.status(500).json({ error: 'Não foi possível atualizar as configurações.' });
  }
});

if (!process.env.VERCEL) {
  app.listen(PORT, async () => {
    console.log(`[Floricultura Flores do Céu API] Servidor rodando na porta ${PORT}`);
    const ok = await testDbConnection();
    if (ok) {
      try {
        await ensureDatabaseSchema();
        console.log('[Neon DB] Schema e catálogo inicial verificados com sucesso.');
      } catch (err) {
        console.error('[Neon DB] Erro ao inicializar schema:', err);
      }
    }
  });
}

export default app;
