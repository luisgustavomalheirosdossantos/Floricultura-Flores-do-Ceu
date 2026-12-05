import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Lock, Mail, User as UserIcon, Phone, Flower2, CheckCircle2, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';

interface RegisterCardProps {
  onSwitchToLogin: () => void;
  onBackToSite?: () => void;
}

export const RegisterCard: React.FC<RegisterCardProps> = ({ onSwitchToLogin, onBackToSite }) => {
  const { register } = useAuth();
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacaoSenha, setConfirmacaoSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!nomeCompleto.trim() || !email.trim() || !senha || !confirmacaoSenha) {
      setErrorMessage('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (senha.length < 6) {
      setErrorMessage('A senha deve possuir no mínimo 6 caracteres.');
      return;
    }

    if (senha !== confirmacaoSenha) {
      setErrorMessage('A confirmação de senha não coincide com a senha informada.');
      return;
    }

    setIsSubmitting(true);
    const result = await register({
      nome_completo: nomeCompleto,
      email,
      telefone,
      senha,
      confirmacao_senha: confirmacaoSenha,
    });
    setIsSubmitting(false);

    if (result.success) {
      setSuccessMessage('Conta criada com sucesso! Redirecionando...');
    } else {
      setErrorMessage(result.error || 'Não foi possível concluir o cadastro.');
    }
  };

  return (
    <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-xl shadow-emerald-900/5 border border-emerald-100/80 transition-all duration-300">
      {/* Cabeçalho com Identidade Floricultura Flores do Céu */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 mb-3 shadow-inner border border-rose-100">
          <Flower2 className="w-8 h-8 animate-spin-slow text-rose-500" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-emerald-950 tracking-tight">
          Floricultura Flores do Céu
        </h1>
        <p className="text-sm text-emerald-700/70 mt-1">
          Criar nova conta de administrador
        </p>
      </div>

      {/* Alerta de Erro */}
      {errorMessage && (
        <div className="mb-5 flex items-start gap-3 p-3.5 rounded-xl bg-rose-50/90 border border-rose-200 text-rose-800 text-sm animate-in fade-in slide-in-from-top-1">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-500 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Alerta de Sucesso */}
      {successMessage && (
        <div className="mb-5 flex items-start gap-3 p-3.5 rounded-xl bg-emerald-50/90 border border-emerald-200 text-emerald-900 text-sm animate-in fade-in slide-in-from-top-1">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-600 mt-0.5" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Nome Completo */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-900/80 mb-1 ml-1">
            Nome Completo
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600/60">
              <UserIcon className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={nomeCompleto}
              onChange={(e) => setNomeCompleto(e.target.value)}
              placeholder="Ex: Maria das Flores"
              required
              className="w-full pl-10 pr-4 py-2.5 bg-emerald-50/40 border border-emerald-200/70 rounded-xl text-emerald-950 text-sm placeholder-emerald-800/30 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition duration-150"
            />
          </div>
        </div>

        {/* E-mail */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-900/80 mb-1 ml-1">
            E-mail
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600/60">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@exemplo.com"
              required
              className="w-full pl-10 pr-4 py-2.5 bg-emerald-50/40 border border-emerald-200/70 rounded-xl text-emerald-950 text-sm placeholder-emerald-800/30 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition duration-150"
            />
          </div>
        </div>

        {/* Telefone (opcional) */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-900/80 mb-1 ml-1">
            Telefone / WhatsApp <span className="text-emerald-600/50 text-[10px] lowercase">(opcional)</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600/60">
              <Phone className="w-4 h-4" />
            </div>
            <input
              type="tel"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              placeholder="(11) 98765-4321"
              className="w-full pl-10 pr-4 py-2.5 bg-emerald-50/40 border border-emerald-200/70 rounded-xl text-emerald-950 text-sm placeholder-emerald-800/30 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition duration-150"
            />
          </div>
        </div>

        {/* Senha */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-900/80 mb-1 ml-1">
            Senha (mínimo 6 caracteres)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600/60">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
              className="w-full pl-10 pr-11 py-2.5 bg-emerald-50/40 border border-emerald-200/70 rounded-xl text-emerald-950 text-sm placeholder-emerald-800/30 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition duration-150"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-emerald-700/60 hover:text-emerald-800 focus:outline-none transition-colors"
              title={showPassword ? 'Ocultar senha' : 'Exibir senha'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Confirmação de Senha */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-900/80 mb-1 ml-1">
            Confirmar Senha
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600/60">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmacaoSenha}
              onChange={(e) => setConfirmacaoSenha(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
              className="w-full pl-10 pr-11 py-2.5 bg-emerald-50/40 border border-emerald-200/70 rounded-xl text-emerald-950 text-sm placeholder-emerald-800/30 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition duration-150"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-emerald-700/60 hover:text-emerald-800 focus:outline-none transition-colors"
              title={showConfirmPassword ? 'Ocultar confirmação' : 'Exibir confirmação'}
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Botão Criar Conta */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-3 flex items-center justify-center gap-2 py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-sm rounded-xl shadow-md shadow-emerald-700/20 hover:shadow-lg hover:shadow-emerald-700/30 transition-all duration-200 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Criando conta no banco...</span>
            </>
          ) : (
            <>
              <span>Criar Conta</span>
            </>
          )}
        </button>
      </form>

      {/* Alternar para Login */}
      <div className="mt-6 pt-5 border-t border-emerald-100 text-center">
        <p className="text-sm text-emerald-800/80">
          Já tem conta?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="font-semibold text-emerald-700 hover:text-emerald-900 hover:underline transition-colors cursor-pointer"
          >
            Faça login
          </button>
        </p>
        {onBackToSite && (
          <button
            type="button"
            onClick={onBackToSite}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700/80 hover:text-emerald-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar para o site da floricultura</span>
          </button>
        )}
      </div>
    </div>
  );
};
