import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Flower2,
  Loader2,
  LogOut,
  MessageSquareQuote,
  Package,
  Pencil,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  ConfiguracoesLoja,
  Depoimento,
  PRODUCT_CATEGORIES,
  Produto,
} from '@/types/shop';
import { formatBRL } from '@/lib/whatsapp';

interface DashboardProps {
  onViewSite: () => void;
}

type AdminTab = 'produtos' | 'depoimentos' | 'configuracoes';

const PRESET_IMAGES = [
  { label: 'Buquê de Rosas', url: '/images/prod-buque-rosas.jpg' },
  { label: 'Buquê Personalizado', url: '/images/prod-buque-personalizado.jpg' },
  { label: 'Arranjo Floral', url: '/images/prod-arranjo-floral.jpg' },
  { label: 'Cesta de Presente', url: '/images/prod-cesta-presente.jpg' },
  { label: 'Planta Ornamental', url: '/images/prod-planta-ornamental.jpg' },
  { label: 'Orquídea Phalaenopsis', url: '/images/prod-orquidea.jpg' },
  { label: 'Flores de Aniversário', url: '/images/prod-flores-aniversario.jpg' },
  { label: 'Datas Comemorativas', url: '/images/prod-datas-comemorativas.jpg' },
];

const EMPTY_PRODUCT_FORM = {
  nome: '',
  categoria: PRODUCT_CATEGORIES[0] as string,
  descricao: '',
  preco: '',
  imagem_url: '/images/prod-buque-rosas.jpg',
  ativo: true,
  disponivel: true,
  destaque: false,
  estoque: '10',
  ordem: '0',
};

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('flora_token');
  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

export const Dashboard: React.FC<DashboardProps> = ({ onViewSite }) => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('produtos');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Data state
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [depoimentos, setDepoimentos] = useState<Depoimento[]>([]);
  const [config, setConfig] = useState<ConfiguracoesLoja>({
    nome_loja: 'Floricultura Flores do Céu',
    whatsapp: '',
    instagram: '@floriculturafloresdoceu',
    email_contato: '',
    endereco: '',
    horario_atendimento: '',
  });

  // Product modal/form state
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [savingProduct, setSavingProduct] = useState(false);

  // Testimonial form state
  const [testimonialForm, setTestimonialForm] = useState({
    nome_cliente: '',
    cidade: '',
    avaliacao: '5',
    comentario: '',
    data_avaliacao: '',
  });
  const [savingTestimonial, setSavingTestimonial] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);

  const showToast = (type: 'ok' | 'err', text: string) => {
    setFeedback({ type, text });
    window.setTimeout(() => setFeedback(null), 4000);
  };

  const fetchAllAdminData = useCallback(async () => {
    try {
      setLoading(true);
      const headers = getAuthHeaders();
      const [prodRes, depRes, cfgRes] = await Promise.all([
        fetch('/api/admin/produtos', { headers, credentials: 'include' }),
        fetch('/api/admin/depoimentos', { headers, credentials: 'include' }),
        fetch('/api/configuracoes', { credentials: 'include' }),
      ]);

      if (prodRes.ok) {
        const d = await prodRes.json();
        setProdutos(d.produtos || []);
      }
      if (depRes.ok) {
        const d = await depRes.json();
        setDepoimentos(d.depoimentos || []);
      }
      if (cfgRes.ok) {
        const d = await cfgRes.json();
        if (d.configuracoes) setConfig(d.configuracoes);
      }
    } catch (err) {
      console.error('Erro ao carregar dados do painel:', err);
      showToast('err', 'Erro ao carregar dados do banco Neon.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllAdminData();
  }, [fetchAllAdminData]);

  const openNewProductModal = () => {
    setEditingProductId(null);
    setProductForm(EMPTY_PRODUCT_FORM);
    setShowProductForm(true);
  };

  const openEditProductModal = (p: Produto) => {
    setEditingProductId(p.id);
    setProductForm({
      nome: p.nome,
      categoria: p.categoria,
      descricao: p.descricao,
      preco: p.preco !== null && p.preco !== undefined ? String(p.preco) : '',
      imagem_url: p.imagem_url,
      ativo: p.ativo,
      disponivel: p.disponivel,
      destaque: p.destaque,
      estoque: String(p.estoque ?? 10),
      ordem: String(p.ordem ?? 0),
    });
    setShowProductForm(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    try {
      const payload = {
        ...productForm,
        preco: productForm.preco ? Number(productForm.preco) : null,
        estoque: Number(productForm.estoque) || 0,
        ordem: Number(productForm.ordem) || 0,
      };
      const url = editingProductId
        ? `/api/admin/produtos/${editingProductId}`
        : '/api/admin/produtos';
      const method = editingProductId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast('err', data.error || 'Erro ao salvar produto.');
        return;
      }
      setShowProductForm(false);
      await fetchAllAdminData();
      showToast('ok', editingProductId ? 'Produto atualizado no site!' : 'Produto cadastrado no catálogo!');
    } catch {
      showToast('err', 'Falha de conexão ao salvar produto.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleToggleProductStatus = async (p: Produto, field: 'ativo' | 'disponivel') => {
    try {
      const res = await fetch(`/api/admin/produtos/${p.id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify({
          ...p,
          [field]: !p[field],
        }),
      });
      if (res.ok) {
        await fetchAllAdminData();
        showToast('ok', 'Visibilidade atualizada no catálogo.');
      }
    } catch {
      showToast('err', 'Não foi possível alterar o status.');
    }
  };

  const handleDeleteProduct = async (id: string, nome: string) => {
    if (!window.confirm(`Deseja realmente remover "${nome}" do catálogo?`)) return;
    try {
      const res = await fetch(`/api/admin/produtos/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      if (res.ok) {
        await fetchAllAdminData();
        showToast('ok', 'Produto removido do banco de dados.');
      }
    } catch {
      showToast('err', 'Erro ao remover produto.');
    }
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingTestimonial(true);
    try {
      const res = await fetch('/api/admin/depoimentos', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify({
          ...testimonialForm,
          avaliacao: Number(testimonialForm.avaliacao) || 5,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast('err', data.error || 'Erro ao salvar depoimento.');
        return;
      }
      setTestimonialForm({
        nome_cliente: '',
        cidade: '',
        avaliacao: '5',
        comentario: '',
        data_avaliacao: '',
      });
      await fetchAllAdminData();
      showToast('ok', 'Depoimento publicado no site!');
    } catch {
      showToast('err', 'Falha ao salvar depoimento.');
    } finally {
      setSavingTestimonial(false);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/depoimentos/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      if (res.ok) {
        await fetchAllAdminData();
        showToast('ok', 'Depoimento removido.');
      }
    } catch {
      showToast('err', 'Erro ao remover depoimento.');
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingConfig(true);
    try {
      const res = await fetch('/api/admin/configuracoes', {
        method: 'PUT',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(config),
      });
      if (res.ok) {
        showToast('ok', 'Informações de contato atualizadas no site!');
      } else {
        showToast('err', 'Não foi possível salvar as configurações.');
      }
    } catch {
      showToast('err', 'Erro ao salvar configurações.');
    } finally {
      setSavingConfig(false);
    }
  };

  const activeVisibleCount = produtos.filter((p) => p.ativo && p.disponivel).length;

  return (
    <div className="min-h-screen bg-flora-beige-50 text-flora-green-950 flex flex-col">
      {/* Top Navbar */}
      <header className="bg-white border-b border-flora-beige-200 shadow-xs sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-flora-green-100 text-flora-green-800 flex items-center justify-center">
              <Flower2 className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-flora-green-950 block leading-tight">
                Floricultura Flores do Céu
              </span>
              <span className="text-[11px] font-semibold tracking-wider text-flora-green-700 uppercase">
                Painel Administrativo
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onViewSite}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-flora-green-50 text-flora-green-800 hover:bg-flora-green-100 transition cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="hidden sm:inline">Ver site público</span>
            </button>

            <div className="hidden md:flex flex-col text-right">
              <span className="text-sm font-semibold text-flora-green-950">
                {user?.nome_completo}
              </span>
              <span className="text-xs text-flora-green-700/75">{user?.email}</span>
            </div>

            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-flora-rose-600 bg-flora-rose-50 hover:bg-flora-rose-100 rounded-xl transition cursor-pointer"
              title="Encerrar sessão"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Feedback Toast */}
        {feedback && (
          <div
            className={`p-4 rounded-2xl border flex items-center gap-3 text-sm font-medium shadow-sm ${
              feedback.type === 'ok'
                ? 'bg-flora-green-50 border-flora-green-700/20 text-flora-green-900'
                : 'bg-flora-rose-50 border-flora-rose-200 text-flora-rose-600'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Summary Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-flora-green-900 via-flora-green-800 to-flora-green-700 text-white shadow-lg relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-flora-green-50 text-xs font-semibold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                Integração ativa com Neon PostgreSQL
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold">
                Olá, {user?.nome_completo}! Gerencie o site da floricultura.
              </h1>
              <p className="text-flora-green-50/85 text-sm mt-1.5 max-w-2xl">
                Qualquer produto ativado, editado ou cadastrado aqui é exibido automaticamente na
                vitrine pública da Floricultura Flores do Céu.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur-xs rounded-2xl px-4 py-3">
                <p className="text-xs text-flora-green-100">Ativos no site</p>
                <p className="font-display text-2xl font-bold">{activeVisibleCount}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xs rounded-2xl px-4 py-3">
                <p className="text-xs text-flora-green-100">Total cadastrados</p>
                <p className="font-display text-2xl font-bold">{produtos.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-flora-beige-200 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('produtos')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
              activeTab === 'produtos'
                ? 'bg-flora-green-800 text-white shadow-xs'
                : 'bg-white text-flora-green-900 hover:bg-flora-beige-100 border border-flora-beige-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Produtos ({produtos.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('depoimentos')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
              activeTab === 'depoimentos'
                ? 'bg-flora-green-800 text-white shadow-xs'
                : 'bg-white text-flora-green-900 hover:bg-flora-beige-100 border border-flora-beige-200'
            }`}
          >
            <MessageSquareQuote className="w-4 h-4" />
            <span>Depoimentos ({depoimentos.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('configuracoes')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
              activeTab === 'configuracoes'
                ? 'bg-flora-green-800 text-white shadow-xs'
                : 'bg-white text-flora-green-900 hover:bg-flora-beige-100 border border-flora-beige-200'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Contato &amp; Endereço</span>
          </button>
        </div>

        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-flora-green-800">
            <Loader2 className="w-8 h-8 animate-spin" />
            <p className="text-sm font-medium">Sincronizando com o Neon PostgreSQL...</p>
          </div>
        ) : (
          <>
            {/* TAB: PRODUTOS */}
            {activeTab === 'produtos' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-flora-green-950">
                      Catálogo de Produtos
                    </h2>
                    <p className="text-sm text-flora-green-900/70">
                      Apenas produtos marcados como <strong>Ativo</strong> e{' '}
                      <strong>Disponível</strong> aparecem no site público.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openNewProductModal}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-flora-green-800 hover:bg-flora-green-900 text-white text-sm font-semibold shadow-sm transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Novo produto</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {produtos.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white rounded-2xl border border-flora-beige-200 overflow-hidden shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[16/10] bg-flora-beige-100 relative overflow-hidden">
                          <img
                            src={p.imagem_url}
                            alt={p.nome}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2.5 left-2.5 flex gap-1.5">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                p.ativo && p.disponivel
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-700 text-white'
                              }`}
                            >
                              {p.ativo && p.disponivel ? 'Visível no site' : 'Oculto no site'}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 space-y-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-flora-rose-600">
                            {p.categoria}
                          </span>
                          <h3 className="font-display text-xl font-bold text-flora-green-950">
                            {p.nome}
                          </h3>
                          <p className="text-xs text-flora-green-900/70 line-clamp-2">
                            {p.descricao}
                          </p>
                          <p className="text-sm font-bold text-flora-green-800">
                            {formatBRL(p.preco) || 'Preço sob consulta'}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 py-3 bg-flora-beige-50 border-t border-flora-beige-200 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleProductStatus(p, 'ativo')}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition ${
                              p.ativo
                                ? 'bg-flora-green-100 text-flora-green-800'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {p.ativo ? 'Ativo' : 'Inativo'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleProductStatus(p, 'disponivel')}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition ${
                              p.disponivel
                                ? 'bg-flora-lilac-100 text-flora-lilac-600'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {p.disponivel ? 'Disponível' : 'Indisponível'}
                          </button>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditProductModal(p)}
                            className="p-1.5 rounded-lg text-flora-green-800 hover:bg-flora-green-100 cursor-pointer"
                            title="Editar produto"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(p.id, p.nome)}
                            className="p-1.5 rounded-lg text-flora-rose-600 hover:bg-flora-rose-100 cursor-pointer"
                            title="Remover produto"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: DEPOIMENTOS */}
            {activeTab === 'depoimentos' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-flora-beige-200 space-y-4 h-fit">
                  <h2 className="font-display text-2xl font-bold text-flora-green-950">
                    Cadastrar Depoimento Real
                  </h2>
                  <p className="text-xs text-flora-green-900/70">
                    Ao cadastrar avaliações reais aqui, os cartões demonstrativos do site serão
                    substituídos automaticamente pelos depoimentos cadastrados.
                  </p>

                  <form onSubmit={handleAddTestimonial} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                        Nome do cliente
                      </label>
                      <input
                        type="text"
                        required
                        value={testimonialForm.nome_cliente}
                        onChange={(e) =>
                          setTestimonialForm({ ...testimonialForm, nome_cliente: e.target.value })
                        }
                        placeholder="Ex: Ana Paula Silva"
                        className="w-full px-3.5 py-2 rounded-xl border border-flora-beige-300 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                          Cidade (opcional)
                        </label>
                        <input
                          type="text"
                          value={testimonialForm.cidade}
                          onChange={(e) =>
                            setTestimonialForm({ ...testimonialForm, cidade: e.target.value })
                          }
                          placeholder="Ex: Centro"
                          className="w-full px-3.5 py-2 rounded-xl border border-flora-beige-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                          Estrelas
                        </label>
                        <select
                          value={testimonialForm.avaliacao}
                          onChange={(e) =>
                            setTestimonialForm({ ...testimonialForm, avaliacao: e.target.value })
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-flora-beige-300 text-sm bg-white"
                        >
                          <option value="5">5 estrelas</option>
                          <option value="4">4 estrelas</option>
                          <option value="3">3 estrelas</option>
                          <option value="2">2 estrelas</option>
                          <option value="1">1 estrela</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                        Data da avaliação (opcional)
                      </label>
                      <input
                        type="date"
                        value={testimonialForm.data_avaliacao}
                        onChange={(e) =>
                          setTestimonialForm({ ...testimonialForm, data_avaliacao: e.target.value })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-flora-beige-300 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                        Comentário
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={testimonialForm.comentario}
                        onChange={(e) =>
                          setTestimonialForm({ ...testimonialForm, comentario: e.target.value })
                        }
                        placeholder="Escreva a avaliação do cliente..."
                        className="w-full px-3.5 py-2 rounded-xl border border-flora-beige-300 text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={savingTestimonial}
                      className="w-full py-2.5 rounded-xl bg-flora-green-800 hover:bg-flora-green-900 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
                    >
                      {savingTestimonial ? 'Salvando...' : 'Adicionar depoimento'}
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  {depoimentos.length === 0 ? (
                    <div className="bg-white p-8 rounded-2xl border border-flora-beige-200 text-center text-sm text-flora-green-900/70">
                      Nenhum depoimento real cadastrado ainda. O site público está exibindo os
                      cartões demonstrativos claramente identificados.
                    </div>
                  ) : (
                    depoimentos.map((d) => (
                      <div
                        key={d.id}
                        className="bg-white p-5 rounded-2xl border border-flora-beige-200 flex items-start justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1">
                            {Array.from({ length: d.avaliacao }).map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <p className="text-sm text-flora-green-900/80 italic">“{d.comentario}”</p>
                          <p className="text-xs font-semibold text-flora-green-950">
                            {d.nome_cliente} {d.cidade ? `— ${d.cidade}` : ''}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteTestimonial(d.id)}
                          className="p-2 rounded-lg text-flora-rose-600 hover:bg-flora-rose-50 cursor-pointer"
                          title="Remover depoimento"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB: CONFIGURACOES */}
            {activeTab === 'configuracoes' && (
              <div className="max-w-2xl bg-white p-6 sm:p-8 rounded-2xl border border-flora-beige-200 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-flora-green-100 text-flora-green-800 flex items-center justify-center">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-flora-green-950">
                      Informações de Contato e Rodapé
                    </h2>
                    <p className="text-xs text-flora-green-900/70">
                      Configure WhatsApp, Instagram e endereço oficial exibidos no site.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSaveConfig} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                      Nome da Floricultura
                    </label>
                    <input
                      type="text"
                      value={config.nome_loja}
                      onChange={(e) => setConfig({ ...config, nome_loja: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                        WhatsApp (com DDD)
                      </label>
                      <input
                        type="text"
                        value={config.whatsapp}
                        onChange={(e) => setConfig({ ...config, whatsapp: e.target.value })}
                        placeholder="Ex: (11) 99999-9999"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                        Instagram
                      </label>
                      <input
                        type="text"
                        value={config.instagram}
                        onChange={(e) => setConfig({ ...config, instagram: e.target.value })}
                        placeholder="@floriculturafloresdoceu"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                        E-mail de contato
                      </label>
                      <input
                        type="email"
                        value={config.email_contato}
                        onChange={(e) => setConfig({ ...config, email_contato: e.target.value })}
                        placeholder="contato@floresdoceu.com.br"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                        Horário de atendimento
                      </label>
                      <input
                        type="text"
                        value={config.horario_atendimento}
                        onChange={(e) =>
                          setConfig({ ...config, horario_atendimento: e.target.value })
                        }
                        placeholder="Ex: Seg a Sáb, 8h às 18h"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                      Endereço da floricultura (exibido no rodapé quando preenchido)
                    </label>
                    <input
                      type="text"
                      value={config.endereco}
                      onChange={(e) => setConfig({ ...config, endereco: e.target.value })}
                      placeholder="Rua, número, bairro e cidade"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={savingConfig}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-flora-green-800 hover:bg-flora-green-900 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
                  >
                    <Save className="w-4 h-4" />
                    <span>{savingConfig ? 'Salvando...' : 'Salvar configurações'}</span>
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </main>

      {/* Modal Criar/Editar Produto */}
      {showProductForm && (
        <div
          className="fixed inset-0 z-50 bg-flora-green-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowProductForm(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-flora-beige-200 mb-5">
              <h3 className="font-display text-2xl font-bold text-flora-green-950">
                {editingProductId ? 'Editar produto' : 'Novo produto'}
              </h3>
              <button
                type="button"
                onClick={() => setShowProductForm(false)}
                className="p-1.5 rounded-full hover:bg-flora-beige-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                  Nome do produto
                </label>
                <input
                  type="text"
                  required
                  value={productForm.nome}
                  onChange={(e) => setProductForm({ ...productForm, nome: e.target.value })}
                  placeholder="Ex: Buquê Jardim Encantado"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                    Categoria
                  </label>
                  <select
                    value={productForm.categoria}
                    onChange={(e) => setProductForm({ ...productForm, categoria: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm bg-white"
                  >
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                    Preço R$ (opcional)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={productForm.preco}
                    onChange={(e) => setProductForm({ ...productForm, preco: e.target.value })}
                    placeholder="159.90"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                  Descrição
                </label>
                <textarea
                  rows={3}
                  required
                  value={productForm.descricao}
                  onChange={(e) => setProductForm({ ...productForm, descricao: e.target.value })}
                  placeholder="Descreva as flores e o acabamento..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-flora-green-900/80 mb-1">
                  URL da imagem
                </label>
                <input
                  type="text"
                  required
                  value={productForm.imagem_url}
                  onChange={(e) => setProductForm({ ...productForm, imagem_url: e.target.value })}
                  placeholder="/images/prod-buque-rosas.jpg"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-flora-beige-300 text-sm"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {PRESET_IMAGES.map((img) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setProductForm({ ...productForm, imagem_url: img.url })}
                      className="px-2 py-1 rounded-lg bg-flora-beige-100 hover:bg-flora-beige-200 text-[11px] font-medium text-flora-green-900 cursor-pointer"
                    >
                      {img.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.ativo}
                    onChange={(e) => setProductForm({ ...productForm, ativo: e.target.checked })}
                  />
                  <span>Produto ativo</span>
                </label>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.disponivel}
                    onChange={(e) =>
                      setProductForm({ ...productForm, disponivel: e.target.checked })
                    }
                  />
                  <span>Disponível para venda</span>
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="px-4 py-2.5 rounded-xl border border-flora-beige-300 text-sm font-medium cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="px-5 py-2.5 rounded-xl bg-flora-green-800 hover:bg-flora-green-900 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
                >
                  {savingProduct ? 'Salvando...' : 'Salvar produto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
